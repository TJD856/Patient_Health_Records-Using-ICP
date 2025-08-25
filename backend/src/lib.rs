use candid::{CandidType, Principal};
use ic_cdk_macros::*;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::cell::RefCell;

mod types;
mod blockchain;

use types::*;
use blockchain::*;

// Global state storage
thread_local! {
    static USERS: RefCell<HashMap<String, User>> = RefCell::new(HashMap::new());
    static HEALTH_RECORDS: RefCell<HashMap<Principal, Vec<HealthRecord>>> = RefCell::new(HashMap::new());
    static USER_PRINCIPALS: RefCell<HashMap<String, Principal>> = RefCell::new(HashMap::new());
}

#[init]
fn init() {
    // Initialize with demo user
    let demo_user = User {
        id: "user-001".to_string(),
        email: "demo@healthhub.com".to_string(),
        password_hash: hash_password("Demo123!"),
        name: "Dr. Sarah Johnson".to_string(),
        role: "healthcare_provider".to_string(),
        avatar: "👩‍⚕️".to_string(),
        blockchain_identity: generate_blockchain_identity("demo@healthhub.com"),
        created_at: ic_cdk::api::time(),
        last_login: ic_cdk::api::time(),
    };

    USERS.with(|users| {
        users.borrow_mut().insert("demo@healthhub.com".to_string(), demo_user);
    });

    // Add sample health records for demo user
    let demo_principal = ic_cdk::api::caller();
    let sample_records = vec![
        HealthRecord {
            id: "rec-001".to_string(),
            title: "Annual Physical Examination".to_string(),
            record_type: "appointments".to_string(),
            date: "2025-08-20".to_string(),
            provider: "Dr. Michael Chen".to_string(),
            description: "Comprehensive annual physical exam. All vitals normal.".to_string(),
            importance: "medium".to_string(),
            tags: vec!["annual".to_string(), "routine".to_string()],
            blockchain_hash: generate_record_hash("Annual Physical Examination"),
            created_at: ic_cdk::api::time(),
            updated_at: ic_cdk::api::time(),
        },
        HealthRecord {
            id: "rec-002".to_string(),
            title: "Hypertension Medication".to_string(),
            record_type: "prescriptions".to_string(),
            date: "2025-08-18".to_string(),
            provider: "Dr. Sarah Wilson".to_string(),
            description: "Lisinopril 10mg daily for blood pressure management.".to_string(),
            importance: "high".to_string(),
            tags: vec!["prescription".to_string(), "daily".to_string()],
            blockchain_hash: generate_record_hash("Hypertension Medication"),
            created_at: ic_cdk::api::time(),
            updated_at: ic_cdk::api::time(),
        },
    ];

    HEALTH_RECORDS.with(|records| {
        records.borrow_mut().insert(demo_principal, sample_records);
    });
}

#[update]
fn register_user(email: String, password: String, name: String) -> Result<AuthResponse, String> {
    // Validate input
    if email.is_empty() || password.is_empty() || name.is_empty() {
        return Err("All fields are required".to_string());
    }

    if !is_valid_email(&email) {
        return Err("Invalid email format".to_string());
    }

    if !is_strong_password(&password) {
        return Err("Password must be at least 8 characters with uppercase, lowercase, number, and special character".to_string());
    }

    // Check if user already exists
    let user_exists = USERS.with(|users| {
        users.borrow().contains_key(&email)
    });

    if user_exists {
        return Err("User already exists".to_string());
    }

    // Generate blockchain identity
    let blockchain_identity = generate_blockchain_identity(&email);

    // Create new user
    let user = User {
        id: format!("user-{}", ic_cdk::api::time()),
        email: email.clone(),
        password_hash: hash_password(&password),
        name: name.clone(),
        role: "patient".to_string(),
        avatar: "👤".to_string(),
        blockchain_identity: blockchain_identity.clone(),
        created_at: ic_cdk::api::time(),
        last_login: ic_cdk::api::time(),
    };

    let caller = ic_cdk::api::caller();

    // Store user
    USERS.with(|users| {
        users.borrow_mut().insert(email.clone(), user);
    });

    USER_PRINCIPALS.with(|principals| {
        principals.borrow_mut().insert(email, caller);
    });

    // Initialize empty health records
    HEALTH_RECORDS.with(|records| {
        records.borrow_mut().insert(caller, Vec::new());
    });

    Ok(AuthResponse {
        success: true,
        user_id: caller,
        name,
        blockchain_identity,
        message: "User registered successfully with blockchain identity".to_string(),
    })
}

#[query]
fn authenticate_user(email: String, password: String) -> Result<AuthResponse, String> {
    if email.is_empty() || password.is_empty() {
        return Err("Please fill in all fields".to_string());
    }

    if !is_valid_email(&email) {
        return Err("Invalid email format".to_string());
    }

    let user = USERS.with(|users| {
        users.borrow().get(&email).cloned()
    });

    match user {
        Some(user) => {
            if verify_password(&password, &user.password_hash) {
                // Update last login
                USERS.with(|users| {
                    if let Some(mut user) = users.borrow_mut().get_mut(&email) {
                        user.last_login = ic_cdk::api::time();
                    }
                });

                let principal = USER_PRINCIPALS.with(|principals| {
                    principals.borrow().get(&email).cloned().unwrap_or(ic_cdk::api::caller())
                });

                Ok(AuthResponse {
                    success: true,
                    user_id: principal,
                    name: user.name,
                    blockchain_identity: user.blockchain_identity,
                    message: "Authentication successful. Blockchain identity verified.".to_string(),
                })
            } else {
                Err("Incorrect password".to_string())
            }
        }
        None => Err("User not found".to_string()),
    }
}

#[update]
fn add_health_record(record: HealthRecordInput) -> Result<String, String> {
    let caller = ic_cdk::api::caller();

    let new_record = HealthRecord {
        id: format!("rec-{}", ic_cdk::api::time()),
        title: record.title,
        record_type: record.record_type,
        date: record.date,
        provider: record.provider,
        description: record.description,
        importance: record.importance,
        tags: record.tags,
        blockchain_hash: generate_record_hash(&record.title),
        created_at: ic_cdk::api::time(),
        updated_at: ic_cdk::api::time(),
    };

    HEALTH_RECORDS.with(|records| {
        let mut records = records.borrow_mut();
        let user_records = records.entry(caller).or_insert_with(Vec::new);
        user_records.push(new_record);
    });

    Ok("Health record added successfully".to_string())
}

#[query]
fn get_user_records() -> Vec<HealthRecord> {
    let caller = ic_cdk::api::caller();

    HEALTH_RECORDS.with(|records| {
        records.borrow().get(&caller).cloned().unwrap_or_default()
    })
}

#[query]
fn get_user_stats() -> UserStats {
    let caller = ic_cdk::api::caller();

    let records = HEALTH_RECORDS.with(|records| {
        records.borrow().get(&caller).cloned().unwrap_or_default()
    });

    let total_records = records.len() as u32;
    let appointments = records.iter().filter(|r| r.record_type == "appointments").count() as u32;
    let prescriptions = records.iter().filter(|r| r.record_type == "prescriptions").count() as u32;
    let lab_results = records.iter().filter(|r| r.record_type == "lab-results").count() as u32;

    UserStats {
        total_records,
        appointments,
        prescriptions,
        lab_results,
        last_updated: records.iter().map(|r| r.updated_at).max().unwrap_or(0),
    }
}

// Utility functions
fn is_valid_email(email: &str) -> bool {
    email.contains('@') && email.contains('.') && email.len() > 5
}

fn is_strong_password(password: &str) -> bool {
    password.len() >= 8 &&
    password.chars().any(|c| c.is_uppercase()) &&
    password.chars().any(|c| c.is_lowercase()) &&
    password.chars().any(|c| c.is_numeric()) &&
    password.chars().any(|c| !c.is_alphanumeric())
}

fn hash_password(password: &str) -> String {
    use sha2::{Sha256, Digest};
    let mut hasher = Sha256::new();
    hasher.update(password.as_bytes());
    hex::encode(hasher.finalize())
}

fn verify_password(password: &str, hash: &str) -> bool {
    hash_password(password) == hash
}
