use crate::types::BlockchainIdentity;
use sha2::{Sha256, Digest};
use hex;

pub fn generate_blockchain_identity(seed: &str) -> BlockchainIdentity {
    let mut hasher = Sha256::new();
    hasher.update(seed.as_bytes());
    hasher.update(ic_cdk::api::time().to_be_bytes());
    let hash = hasher.finalize();

    // Generate Ethereum-style address
    let address = format!("0x{}", hex::encode(&hash[0..20]));

    // Generate public key
    let mut pub_hasher = Sha256::new();
    pub_hasher.update(&hash);
    pub_hasher.update(b"publickey");
    let pub_hash = pub_hasher.finalize();
    let public_key = format!("0x04{}", hex::encode(&pub_hash[0..32]));

    // Generate private key hash (never store actual private key)
    let mut priv_hasher = Sha256::new();
    priv_hasher.update(&hash);
    priv_hasher.update(b"privatekey");
    let priv_hash = priv_hasher.finalize();
    let private_key_hash = hex::encode(&priv_hash[0..16]);

    // Generate verification hash
    let mut verify_hasher = Sha256::new();
    verify_hasher.update(&address);
    verify_hasher.update(&public_key);
    let verification_hash = hex::encode(verify_hasher.finalize());

    BlockchainIdentity {
        address,
        public_key,
        private_key_hash,
        verification_hash,
        created_at: ic_cdk::api::time(),
        verified: true,
    }
}

pub fn generate_record_hash(data: &str) -> String {
    let mut hasher = Sha256::new();
    hasher.update(data.as_bytes());
    hasher.update(ic_cdk::api::time().to_be_bytes());
    format!("0x{}", hex::encode(&hasher.finalize()[0..16]))
}

pub fn verify_blockchain_identity(identity: &BlockchainIdentity) -> bool {
    let mut hasher = Sha256::new();
    hasher.update(&identity.address);
    hasher.update(&identity.public_key);
    let expected_hash = hex::encode(hasher.finalize());
    expected_hash == identity.verification_hash
}
