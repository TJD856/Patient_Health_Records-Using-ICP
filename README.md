# HealthHub - Blockchain Health Records DApp

A decentralized health records application built with Rust canisters on Internet Computer Protocol (ICP), React frontend, and blockchain identity management.

## 🚀 Tech Stack

- **Backend**: Rust with IC Canisters
- **Frontend**: React 18 with TypeScript
- **Blockchain**: Internet Computer Protocol (ICP)
- **Configuration**: TOML files
- **Package Manager**: Cargo (Rust) + npm (React)
- **Deployment**: Dfinity SDK (dfx)

## 📋 Prerequisites

1. **Install Dfinity SDK**:
   ```bash
   sh -ci "$(curl -fsSL https://sdk.dfinity.org/install.sh)"
   ```

2. **Install Rust**:
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   source $HOME/.cargo/env
   ```

3. **Install Node.js (v18+)**:
   ```bash
   # Using nvm
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   nvm install 18
   nvm use 18
   ```

4. **Install wasm-pack**:
   ```bash
   cargo install wasm-pack
   ```

## 🏗️ Project Structure

```
health-records-blockchain/
├── README.md
├── dfx.json                 # Dfinity configuration
├── Cargo.toml              # Rust workspace configuration
├── backend/
│   ├── Cargo.toml          # Backend canister dependencies
│   ├── src/
│   │   ├── lib.rs          # Main canister logic
│   │   ├── types.rs        # Data structures
│   │   └── blockchain.rs   # Blockchain identity management
├── frontend/
│   ├── package.json        # React dependencies
│   ├── tsconfig.json       # TypeScript configuration
│   ├── src/
│   │   ├── App.tsx         # Main React application
│   │   ├── components/     # React components
│   │   └── services/       # IC integration services
└── .gitignore
```

## 🚀 Quick Start

### 1. Clone and Setup
```bash
# Extract the zip file
unzip health-records-blockchain.zip
cd health-records-blockchain

# Install dependencies
npm install
```

### 2. Start Local IC Network
```bash
# Start the local Internet Computer replica
dfx start --clean --background
```

### 3. Deploy Canisters
```bash
# Deploy the backend canister
dfx deploy backend

# Deploy the frontend canister
dfx deploy frontend
```

### 4. Run Development Server
```bash
# Start React development server
npm start

# Or run the full stack
dfx deploy --with-cycles 1000000000000
```

## 🔧 Available Commands

### Backend (Rust Canister)
```bash
# Build the backend canister
cargo build --target wasm32-unknown-unknown --release

# Test the canister locally
cargo test

# Deploy backend only
dfx deploy backend
```

### Frontend (React)
```bash
# Install React dependencies
cd frontend && npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

### Dfinity Commands
```bash
# Check canister status
dfx canister status backend

# Call canister methods
dfx canister call backend register_user '("demo@healthhub.com", "Demo123!", "Dr. Sarah Johnson")'

# Get canister info
dfx canister id backend
dfx canister id frontend
```

## 🔐 Authentication & Blockchain

### User Registration
```bash
# Register a new user (generates blockchain identity)
dfx canister call backend register_user '("email@example.com", "password", "Full Name")'
```

### User Login
```bash
# Authenticate user (validates and returns blockchain identity)
dfx canister call backend authenticate_user '("email@example.com", "password")'
```

### Health Records
```bash
# Add health record
dfx canister call backend add_health_record '(record {
  title = "Annual Physical";
  record_type = "appointment";
  provider = "Dr. Smith";
  description = "Routine checkup";
  importance = "medium";
})'

# Get user records
dfx canister call backend get_user_records '(principal "USER_PRINCIPAL")'
```

## 🌐 Deployment

### Local Development
```bash
dfx start --clean
dfx deploy
```

### IC Mainnet Deployment
```bash
# Add cycles for mainnet deployment
dfx wallet balance
dfx deploy --network ic --with-cycles 1000000000000
```

## 🏥 Features

- ✅ **Blockchain Identity Management**: Unique cryptographic identities
- ✅ **Secure Authentication**: Credential validation with blockchain verification
- ✅ **Health Records CRUD**: Create, read, update, delete medical records
- ✅ **Decentralized Storage**: Records stored on Internet Computer
- ✅ **React Frontend**: Modern, responsive user interface
- ✅ **TypeScript Support**: Type-safe development
- ✅ **Canister Security**: IC-native access control

## 🔒 Security Features

- **Principal-based Authentication**: IC native identity management
- **Encrypted Data Storage**: Health records encrypted on-chain
- **Access Control**: User-specific data isolation
- **Blockchain Verification**: Cryptographic proof of identity
- **Tamper-proof Records**: Immutable health record history

## 📊 Demo Accounts

After deployment, you can test with:
- **Email**: demo@healthhub.com
- **Password**: Demo123!

## 🐛 Troubleshooting

### Common Issues

1. **Dfx not found**:
   ```bash
   source ~/.bashrc
   # or
   export PATH=$HOME/bin:$PATH
   ```

2. **Canister deployment fails**:
   ```bash
   dfx stop
   dfx start --clean
   dfx deploy
   ```

3. **React build issues**:
   ```bash
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Rust compilation errors**:
   ```bash
   rustup update
   cargo clean
   cargo build
   ```

## 📚 Additional Resources

- [Internet Computer Documentation](https://internetcomputer.org/docs/current/home)
- [Dfinity SDK Guide](https://sdk.dfinity.org/docs/index.html)
- [Rust Canister Development](https://internetcomputer.org/docs/current/developer-docs/backend/rust/)
- [React Documentation](https://reactjs.org/docs/getting-started.html)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `cargo test && npm test`
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

---
Built with ❤️ using Rust, React, and Internet Computer Protocol
