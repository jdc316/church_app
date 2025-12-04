# Church App

A comprehensive, mobile-first application for churches, integrating with Planning Center.

## Tech Stack
- **Framework**: Expo (React Native)
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS)
- **Backend**: Supabase
- **Icons**: Lucide React Native

## Setup Instructions

### 1. Prerequisites
- Node.js (LTS recommended)
- Watchman (`brew install watchman`)
- Git

### 2. Environment Setup

#### Supabase
1. Create a project at [supabase.com](https://supabase.com).
2. Get your URL and Anon Key.
3. Create a `.env` file in the root:
   ```bash
   EXPO_PUBLIC_SUPABASE_URL=your_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_key
   ```

#### iOS (Mac)
1. Install Xcode from App Store.
2. `xcode-select --install`
3. `sudo gem install cocoapods`

#### Android
1. Install Android Studio.
2. Install Android SDK & Emulator via SDK Manager.
3. Set `ANDROID_HOME` in your shell profile.

### 3. Running the App

```bash
# Install dependencies
npm install

# Run on iOS Simulator
npm run ios

# Run on Android Emulator
npm run android

# Run on Web
npm run web
```

## Deployment (Azure)

The web version of this app is deployed to Azure Static Web Apps using Terraform.

### Prerequisites
- [Terraform](https://developer.hashicorp.com/terraform/downloads)
- [Azure CLI](https://docs.microsoft.com/en-us/cli/azure/install-azure-cli)

### Deploying Infrastructure

1. Login to Azure:
   ```bash
   az login
   ```

2. Initialize and Apply Terraform:
   ```bash
   cd terraform
   terraform init
   terraform apply
   ```

3. Get the Deployment Token:
   ```bash
   terraform output -raw deployment_token
   ```
   Use this token in your CI/CD pipeline (GitHub Actions) to deploy the app code.

   > **Note:** Deployments are triggered only when changes are merged into the `main` branch.

## Features (Planned)
- Church-based Auth (Planning Center)
- Group Chats
- Role-based Access
- Directory
- Sermons & Notes
- Giving Integration
- School (LMS)
