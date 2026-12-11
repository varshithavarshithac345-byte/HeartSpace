# HeartSpace – Every Feeling Deserves a Place

\<p align="center">
&#x20; \<img src="Downloads/UMEED/public/heartspace-logo.png" alt="HeartSpace Logo" width="150"/>
\</p>

\<h3 align="center">A Safe Space to Express, Connect, and Grow.\</h3>

\<p align="center">   \<strong>Every Feeling Deserves a Place.\</strong> \</p>

\<p align="center">   \<a href="[https://heart-space-phi.vercel.app/](https://heart-space-phi.vercel.app/)">Live Application\</a> |   \<a href="[https://github.com/varshithavarshithac345-byte/HeartSpace](https://github.com/varshithavarshithac345-byte/HeartSpace)">GitHub Repository\</a> \</p>

---

## 1. About the Project

**HeartSpace** is a mental wellness and emotional support web application designed to provide users with a welcoming digital environment where they can express their feelings, access emotional support, and connect with others.

Mental and emotional well-being are important aspects of everyday life. However, many individuals hesitate to express their emotions or seek support because of social pressure, fear of judgment, or a lack of accessible resources.

HeartSpace aims to address these challenges by bringing together AI-assisted emotional support, community interaction, wellness-related features, and access to professional support resources in one platform.

The application focuses on creating an inclusive and supportive environment where everyone can feel heard, valued, and respected.

**Project Tagline:** Every Feeling Deserves a Place.

## 2. Problem Statement

Many individuals experience emotional stress, loneliness, anxiety, and other personal challenges but may not have an accessible or comfortable environment to express themselves.

Some common challenges include:

- Difficulty expressing personal feelings.
- Limited access to emotional support resources.
- Feeling isolated or disconnected from others.
- Hesitation to seek professional assistance.
- Lack of awareness about available support systems.
- Difficulty maintaining awareness of personal wellness.

HeartSpace aims to bring different forms of emotional support together through a single digital platform.

## 3. Proposed Solution

HeartSpace provides an integrated platform with multiple support features.

1. **AI Companion:** An AI-assisted conversational space where users can express their thoughts and receive supportive responses.
2. **Support Circles:** A community-based feature that allows users to explore supportive groups and request membership.
3. **Wellness Dashboard:** A dedicated interface for users to engage with wellness-related information and activities.
4. **Professional Help Directory:** A resource for finding appropriate professional support.
5. **Emergency Support:** Quick access to important emergency and mental health support resources.

## 4. Key Features

### 4.1 AI Companion

The AI Companion provides a conversational space where users can share their thoughts and feelings.

Key highlights:

- Interactive conversational interface.
- Supportive environment for expressing emotions.
- AI-assisted responses.
- Encourages emotional reflection.
- User-friendly chat experience.

### 4.2 Support Circles

Support Circles encourage community interaction and help users connect with supportive groups.

Key highlights:

- Browse available support circles.
- View circle descriptions and categories.
- Submit requests to join a circle.
- Track membership request status.
- Membership request approval and rejection workflow.
- Moderator-based request management.

### 4.3 Wellness Dashboard

The Wellness Dashboard provides a dedicated interface for engaging with personal wellness activities and information.

Key highlights:

- Centralized wellness interface.
- Organized wellness-related information.
- User-friendly dashboard experience.
- Encourages consistent attention to emotional well-being.

### 4.4 Professional Help Directory

The platform includes a dedicated area for accessing professional support information.

Its purpose is to encourage users to seek qualified assistance when they need support beyond the application.

### 4.5 Emergency Support

HeartSpace includes quick-access emergency support information.

Important Indian support resources include:

- Emergency Response: **112**
- Tele-MANAS Mental Health Support: **14416**

These resources help users identify appropriate support channels during difficult situations.

### 4.6 User Authentication

HeartSpace integrates Supabase Authentication.

Key highlights:

- Email-based authentication.
- Google OAuth integration.
- Session management.
- Authenticated access to user-related functionality.

### 4.7 Moderator Dashboard

HeartSpace includes a moderator interface for managing Support Circle membership requests.

Key highlights:

- View incoming membership requests.
- Review pending requests.
- Approve membership requests.
- Reject membership requests.
- Manage the community request workflow.

## 5. Technology Stack

HeartSpace is developed using modern web technologies.

| Technology              | Purpose                           |
| ----------------------- | --------------------------------- |
| React                   | Frontend user interface           |
| TypeScript              | Type-safe application development |
| Vite                    | Development server and build tool |
| Supabase                | Backend services                  |
| PostgreSQL              | Relational database               |
| Supabase Authentication | User authentication               |
| HTML5                   | Application structure             |
| CSS3                    | Styling and layouts               |
| JavaScript              | Application functionality         |
| Git                     | Version control                   |
| GitHub                  | Source code management            |
| Vercel                  | Application deployment            |

### Frontend Technologies

**React:** Used to build reusable UI components and interactive application interfaces.

**TypeScript:** Improves code maintainability and helps identify potential errors during development.

**Vite:** Provides a fast development environment and production build process.

**HTML5 and CSS3:** Used to structure and style the application.

### Backend Technologies

**Supabase:** Provides backend services, including authentication and database connectivity.

**PostgreSQL:** Used as the relational database for storing application data.

**Supabase Authentication:** Supports email-based authentication and Google OAuth integration.

## 6. Application Architecture

HeartSpace follows a frontend-and-backend architecture.

```text
                  USER
                    |
                    v
           HEARTSPACE WEB APP
                    |
                    v
           REACT + TYPESCRIPT
                    |
          ---------------------
          |         |         |
          v         v         v
         AI      SUPPORT   WELLNESS
      COMPANION   CIRCLES  DASHBOARD
          |         |         |
          ---------------------
                    |
                    v
                SUPABASE
                    |
          -------------------
          |                 |
          v                 v
    AUTHENTICATION       DATABASE
                            |
                            v
                       POSTGRESQL
```

The frontend communicates with Supabase services to support authentication and database-related functionality.

## 7. Project Structure

The application is organized within the `Downloads/UMEED` directory of the GitHub repository.

```text
HeartSpace/
│
└── Downloads/
    └── UMEED/
        │
        ├── public/
        │   ├── heartspace-logo.png
        │   └── umeed-hero.png
        │
        ├── src/
        │   ├── App.tsx
        │   └── supabase.ts
        │
        ├── .env
        ├── .gitignore
        ├── index.html
        ├── package.json
        ├── package-lock.json
        ├── tsconfig.json
        └── vite.config.ts
```

Note: This is a simplified representation of the main project files and does not include every source file.

## 8. Installation and Setup

Follow these steps to run HeartSpace locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)
- A Supabase account

### Step 1: Clone the Repository

```bash
git clone https://github.com/varshithavarshithac345-byte/HeartSpace.git
```

### Step 2: Navigate to the Application Directory

```bash
cd HeartSpace/Downloads/UMEED
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the application directory.

Add your Supabase project credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace the placeholder values with your actual Supabase project credentials.

**Important:** Never upload your `.env` file or expose your Supabase service role key in frontend code or a public repository.

### Step 5: Start the Development Server

```bash
npm run dev
```

Vite will start the local development server. Open the URL displayed in your terminal.

### Step 6: Create a Production Build

To generate the production-ready application:

```bash
npm run build
```

The generated production files will be available in the `dist` directory.

## 9. Live Deployment

HeartSpace is deployed using Vercel.

**Live Application:**

[https://heart-space-phi.vercel.app/](https://heart-space-phi.vercel.app/)

**GitHub Repository:**

[https://github.com/varshithavarshithac345-byte/HeartSpace](https://github.com/varshithavarshithac345-byte/HeartSpace)

Vercel hosts the production frontend, while Supabase provides the configured backend services.

## 10. Security Considerations

HeartSpace uses Supabase for authentication and backend connectivity.

Important security considerations include:

- Keep private credentials secure.
- Never expose service role keys in frontend code.
- Configure appropriate Row Level Security (RLS) policies.
- Restrict database operations according to user permissions.
- Validate user input.
- Protect moderator-only operations.
- Avoid storing unnecessary sensitive user information.

## 11. Project Objectives

The primary objectives of HeartSpace are:

1. To create an accessible digital emotional support platform.
2. To encourage users to express their feelings without fear of judgment.
3. To provide AI-assisted conversational support.
4. To encourage meaningful community connections.
5. To promote awareness of emotional wellness.
6. To make professional and emergency support resources easier to access.
7. To develop an integrated and user-friendly support ecosystem.

## 12. Future Enhancements

Potential future improvements include:

- Enhanced AI Companion capabilities.
- Additional wellness tracking features.
- More community interaction options.
- Improved personalization.
- Additional accessibility features.
- More comprehensive wellness analytics.
- Enhanced moderator tools.
- Improved security and testing.
- Further mobile experience improvements.

## 13. Social Impact

HeartSpace aims to contribute towards a more supportive digital environment by encouraging emotional expression, community connection, and awareness of professional support.

By combining technology with a human-centered approach, the platform aims to make emotional support resources more approachable and accessible.

## 14. Disclaimer

HeartSpace is intended as a supportive wellness platform and is not a substitute for professional mental healthcare, medical diagnosis, or emergency services.

AI-generated responses should not be treated as professional medical advice. Users experiencing serious distress or an emergency should seek qualified professional assistance or contact appropriate emergency services.

## 15. Developer Information

**Developer:** Varshitha

**Education:** Computer Science and Engineering – Data Science

**Institution:** Bangalore Institute of Technology

### Project Links

- **Live Application:** [https://heart-space-phi.vercel.app/](https://heart-space-phi.vercel.app/)
- **GitHub Repository:** [https://github.com/varshithavarshithac345-byte/HeartSpace](https://github.com/varshithavarshithac345-byte/HeartSpace)

---

**HeartSpace – Every Feeling Deserves a Place.**
