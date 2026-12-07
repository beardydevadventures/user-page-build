# Personal GitHub homepage

Install the locked dependencies with `npm ci` (Node.js 22.22.2+ on the 22 line, 24.15.0+ on the 24 line, or 26+).

- `npm start`: Start development at http://localhost:3000.
- `npm test`: Run the tests once.
- `npm run test:watch`: Run tests in watch mode.
- `npm run lint`: Lint the application source.
- `npm run build`: Build the production site into `build/`.
- `npm run preview`: Preview that production build locally.

The build uses relative asset URLs so static hosting can serve it from the root or a project subdirectory.
The homepage reads public GitHub repositories and WordPress posts without credentials. If either feed is temporarily unavailable, the rest of the page remains usable.
