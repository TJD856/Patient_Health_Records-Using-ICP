use candid::{CandidType, Principal};
use serde::{Deserialize, Serialize};

#[derive(CandidType, Serialize, Deserialize, Clone, Debug)]
pub struct User {
    pub id: String,
    pub email: String,
    pub password_hash: String,
    pub name: String,
    pub role: String,
    pub avatar: String,
    pub blockchain_identity: BlockchainIdentity,
    pub created_at: u64,
    pub last_login: u64,
}

#[derive(CandidType, Serialize, Deserialize, Clone, Debug)]
pub struct BlockchainIdentity {
    pub address: String,
    pub public_key: String,
    pub private_key_hash: String,
    pub verification_hash: String,
    pub created_at: u64,
    pub verified: bool,
}

#[derive(CandidType, Serialize, Deserialize, Clone, Debug)]
pub struct HealthRecord {
    pub id: String,
    pub title: String,
    pub record_type: String,
    pub date: String,
    pub provider: String,
    pub description: String,
    pub importance: String,
    pub tags: Vec<String>,
    pub blockchain_hash: String,
    pub created_at: u64,
    pub updated_at: u64,
}

#[derive(CandidType, Serialize, Deserialize, Clone, Debug)]
pub struct HealthRecordInput {
    pub title: String,
    pub record_type: String,
    pub date: String,
    pub provider: String,
    pub description: String,
    pub importance: String,
    pub tags: Vec<String>,
}

#[derive(CandidType, Serialize, Deserialize, Clone, Debug)]
pub struct AuthResponse {
    pub success: bool,
    pub user_id: Principal,
    pub name: String,
    pub blockchain_identity: BlockchainIdentity,
    pub message: String,
}

#[derive(CandidType, Serialize, Deserialize, Clone, Debug)]
pub struct UserStats {
    pub total_records: u32,
    pub appointments: u32,
    pub prescriptions: u32,
    pub lab_results: u32,
    pub last_updated: u64,
}
