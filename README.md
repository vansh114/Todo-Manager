# Todo Manager

> Stay organized, get things done

A modern, feature-rich todo application built with React Native and Expo. Clean interface with dark theme, comprehensive task management, and smooth user experience across iOS, Android, and web platforms.

## 🚀 Features

- ✅ **Add/Edit/Delete Tasks** - Complete task management functionality
- 🔄 **Toggle Task Status** - Mark tasks as completed or pending
- 📊 **Task Statistics** - View total, completed, and remaining tasks
- 🎯 **Bulk Operations** - Toggle all tasks or clear completed tasks
- 🎨 **Modern Dark UI** - Sleek dark theme with smooth animations
- 📱 **Cross-Platform** - Works on iOS, Android, and web
- 💾 **State Management** - Efficient state handling with React Context API

## 📁 Project Structure

```
todo/
├── components/
│   ├── UI/
│   │   └── Button.js          # Reusable button component
│   ├── TodoHeader.js          # Input form and statistics display
│   ├── TodoItem.js            # Individual todo item with actions
│   └── TodoList.js            # List container and empty state
├── context/
│   └── todo-context.js        # Context API for state management
├── App.js                     # Main application component
├── package.json              # Project dependencies and scripts
└── README.md                 # Project documentation
```

## 🛠️ Technology Stack

- **Framework:** React Native (0.79.5)
- **Platform:** Expo (^53.0.20)
- **UI Library:** React Native built-in components
- **Icons:** @expo/vector-icons (MaterialIcons, Ionicons)
- **State Management:** React Context API with useReducer
- **Language:** JavaScript (ES6+)
- **Styling:** StyleSheet API with modern design patterns

## 📋 Requirements

- Node.js (version 16 or higher)
- npm or yarn package manager
- Expo CLI (optional but recommended)
- For mobile testing:
  - iOS: Xcode and iOS Simulator (macOS only)
  - Android: Android Studio and Android Emulator
  - Physical device: Expo Go app

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd todo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

## 💻 Usage

### Development Commands

```bash
# Start the Expo development server
npm start

# Run on Android device/emulator
npm run android

# Run on iOS device/simulator (macOS only)
npm run ios

# Run in web browser
npm run web
```

### Using the App

1. **Adding Tasks**

   - Type your task in the input field
   - Press "Add" button to create the task

2. **Managing Tasks**

   - Tap the circle icon to mark tasks as complete/incomplete
   - Tap "Edit" to modify task text
   - Tap "Delete" to remove tasks

3. **Bulk Operations**

   - **Toggle All**: Mark all tasks as complete or incomplete
   - **Clear Done**: Remove all completed tasks
   - **Clear All Tasks**: Remove all tasks (use with caution)

4. **Statistics**
   - View real-time counts of total, completed, and remaining tasks

## 🏗️ Architecture

### State Management

The app uses React Context API with `useReducer` for efficient state management:

- **TodoContext**: Provides centralized state and actions
- **Actions**: ADD, UPDATE, REMOVE, TOGGLE, CLEARALL, TOGGLEALL, CLEARCOMPLETED
- **State**: Simple array of todo objects with id, title, and completed status

### Component Structure

- **App.js**: Root component with provider wrapper
- **TodoHeader**: Input form, statistics cards, and bulk action buttons
- **TodoList**: Scrollable list with empty state handling
- **TodoItem**: Individual task with inline editing and action buttons
- **Button**: Reusable UI component with press animations

## 🎨 Design Features

- **Dark Theme**: Modern dark color scheme (#1a1a1a, #2D2D2D)
- **Smooth Animations**: Press effects and visual feedback
- **Responsive Layout**: Adapts to different screen sizes
- **Accessibility**: Proper contrast ratios and interactive elements
- **Visual Hierarchy**: Clear typography and spacing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow React Native best practices
- Maintain consistent code formatting
- Test on multiple platforms before submitting
- Update documentation for new features
- Ensure accessibility standards are met

## 📝 Environment Configuration

This project doesn't require any environment variables or external API configurations. All functionality is self-contained within the app.

## 🐛 Troubleshooting

**Common Issues:**

1. **Metro bundler issues**

   ```bash
   npx expo start --clear
   ```

2. **iOS build issues**

   ```bash
   cd ios && pod install && cd ..
   ```

3. **Android build issues**
   - Ensure Android SDK is properly configured
   - Check device/emulator is running

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with React Native and Expo
- Icons provided by @expo/vector-icons
- Inspired by modern todo app designs

---

**Made with ❤️ for productivity enthusiasts**
