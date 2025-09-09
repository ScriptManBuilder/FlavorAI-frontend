# FlavorAI - Personal Recipe Discovery Platform

FlavorAI is a full-stack web application that helps users discover, create, and manage recipes. Built with modern technologies including React, TypeScript, Node.js, and PostgreSQL, it provides a complete solution for food enthusiasts to share their culinary creations.

## 🌟 Features

### Core Functionality
- **User Authentication**: Secure JWT-based registration and login system
- **Recipe Management**: Create, edit, delete, and organize personal recipes
- **Recipe Discovery**: Browse and explore recipes from other users
- **Interactive Rating System**: Rate recipes with 1-5 stars and see community ratings
- **Personal Recipe Collection**: Dedicated section for managing your own recipes
- **Detailed Recipe View**: Complete recipe information with ingredients, instructions, and metadata

### Advanced Features
- **Smart Search**: Search recipes by name, ingredients, description, or cuisine type
- **Advanced Filtering**: Filter by cuisine, difficulty level, preparation time, and tags
- **Image Support**: Upload and display recipe photos via URL
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Real-time Updates**: Live updates when recipes are created, edited, or rated

## 🛠️ Tech Stack

### Frontend
- **React 19+** with TypeScript for type-safe development
- **Tailwind CSS** for modern, responsive styling
- **React Router DOM** for client-side routing
- **Lucide React** for beautiful icons
- **Context API + useReducer** for state management

### Backend
- **Node.js** with Express.js framework
- **TypeScript** for backend type safety
- **PostgreSQL** database with Prisma ORM
- **JWT Authentication** for secure user sessions
- **RESTful API** design with comprehensive endpoints

### DevOps & Tools
- **Create React App** for frontend tooling
- **ESLint & Prettier** for code quality
- **Git** for version control

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**

### Backend Setup

1. Clone the repository and navigate to backend:
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials and JWT secret
```

4. Set up the database:
```bash
npx prisma migrate dev
npx prisma generate
```

5. Start the backend server:
```bash
npm run dev
```
The API will be available at `http://localhost:3000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Configure API_URL if different from default
```

4. Start the development server:
```bash
npm start
```

5. Open [http://localhost:3001](http://localhost:3001) to view the app in your browser.

## 📁 Project Architecture

### Backend Structure
```
backend/
├── src/
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Authentication & validation
│   ├── models/         # Database models
│   ├── routes/         # API route definitions
│   ├── services/       # Business logic
│   └── utils/          # Helper functions
├── prisma/             # Database schema & migrations
└── package.json
```

### Frontend Structure

```
frontend/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Auth/            # Login & registration forms
│   │   ├── Layout/          # Header, navigation, layout
│   │   └── Recipe/          # Recipe cards, forms, details
│   ├── contexts/            # React Context providers
│   │   ├── AuthContext.tsx  # User authentication state
│   │   └── RecipeContext.tsx # Recipe data management
│   ├── pages/               # Main application pages
│   │   ├── Home.tsx         # Dashboard with featured recipes
│   │   ├── Recipes.tsx      # Browse all recipes
│   │   ├── MyRecipes.tsx    # User's personal recipes
│   │   ├── AddRecipe.tsx    # Create new recipe form
│   │   └── RecipeDetails.tsx # Detailed recipe view
│   ├── services/            # API communication
│   │   └── api.ts          # Backend API integration
│   ├── types/               # TypeScript definitions
│   └── App.tsx             # Main application component
└── package.json
```

## 🎨 Design System

The application features a modern design with:
- **Primary Colors**: Orange gradient (#FB923C to #F97316) for branding and CTAs
- **Secondary Colors**: Blue tones for information and navigation
- **Neutral Palette**: Comprehensive gray scale for text and backgrounds
- **Typography**: Inter font family for excellent readability
- **Components**: Consistent spacing, shadows, and interactive states

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Recipes
- `GET /api/recipes` - Get all recipes (with filtering)
- `GET /api/recipes/:id` - Get specific recipe
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/user/:id` - Get user's recipes

### Ratings
- `POST /api/recipes/:id/ratings` - Rate a recipe
- `GET /api/recipes/:id/ratings` - Get recipe ratings

## 🗄️ Database Schema

### Users Table
- User authentication and profile information
- Preferences and dietary restrictions
- Recipe authorship tracking

### Recipes Table
- Complete recipe data with ingredients and instructions
- Metadata including timing, difficulty, and cuisine
- Image URLs and tagging system

### Ratings Table
- User recipe ratings (1-5 stars)
- Comments and review system
- Average rating calculations

## 🛠️ Available Scripts

### Frontend
- `npm start` - Start development server (port 3001)
- `npm test` - Run test suite
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run eject` - Eject from Create React App

### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run migrate` - Run database migrations
- `npm run seed` - Seed database with sample data

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
DATABASE_URL=postgresql://username:password@localhost:5432/flavorai
JWT_SECRET=your-secret-key
NODE_ENV=development
PORT=3000
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:3000/api
```

## 🏗️ Development Workflow

1. **Setup**: Follow installation instructions for both backend and frontend
2. **Development**: Use `npm run dev` for backend and `npm start` for frontend
3. **Testing**: Write and run tests for new features
4. **Building**: Use `npm run build` for production builds

## 📱 Browser Support

- **Chrome** (latest)
- **Firefox** (latest)
- **Safari** (latest)
- **Edge** (latest)
- **Mobile browsers** (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Follow TypeScript best practices
- Use Prettier for code formatting
- Write meaningful commit messages
- Add tests for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern React and Node.js ecosystems
- Styled with Tailwind CSS for rapid development
- Icons provided by Lucide React
- Database management with Prisma ORM
