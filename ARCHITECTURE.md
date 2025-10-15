# Architecture Overview

## Key Design Decisions

### 1. Abstract Player System

The most important architectural decision is the **abstract Player class** that enables the **Strategy Pattern**:

```typescript
abstract class Player {
  abstract getNextMove(board: Board, validMoves: Position[]): Position | null;
}
```

**Benefits:**
- **Extensibility**: Add new player types without modifying existing code
- **Testability**: Easy to mock and test different player behaviors
- **Business Flexibility**: Can easily add features like:
  - Network multiplayer players
  - AI with different strategies
  - Replay/tutorial players
  - Custom user-scripted AI

**Current Implementations:**
- `HumanPlayer`: Waits for UI input
- `BotPlayer`: Three difficulty levels (Easy, Medium, Hard)

**Future Implementations:**
- `NetworkPlayer`: For online multiplayer
- `ReplayPlayer`: For game replay functionality
- `MLPlayer`: Machine learning-based AI
- `ScriptedPlayer`: User-created AI scripts

### 2. Separation of Game Logic

All game rules are implemented as **pure functions** in [src/utils/gameLogic.ts](src/utils/gameLogic.ts):

```typescript
export const getValidMoves = (board: Board, player: CellValue): Position[]
export const applyMove = (board: Board, row: number, col: number, player: CellValue): Board
export const isGameOver = (board: Board): boolean
```

**Benefits:**
- **Testability**: Pure functions are easy to unit test
- **Reusability**: Can be used in different contexts (web workers, Node.js)
- **Performance**: Easy to optimize (memoization, caching)
- **Maintainability**: No side effects or hidden dependencies

### 3. Redux Toolkit for State Management

Using Redux Toolkit instead of Context API provides:

**Advantages:**
- Better performance for frequent updates
- Powerful DevTools for debugging
- Middleware support (for undo/redo, persistence, analytics)
- Time-travel debugging
- Easier to add complex features

**State Structure:**
```typescript
interface GameState {
  board: Board;
  currentPlayer: 1 | 2;
  status: GameStatus;
  validMoves: Position[];
  player1: PlayerConfig;
  player2: PlayerConfig;
  score: { black: number; white: number };
  gameMode: GameMode;
  elapsedTime: number;
  moveHistory: Position[];
  winner: 1 | 2 | null;
}
```

### 4. Component Composition

Small, focused components instead of monolithic ones:

**Component Hierarchy:**
```
App
├── GameStatus (displays current game state)
├── Board
│   └── Cell (individual board squares)
├── ScoreDisplay (player scores)
├── GameControls (game configuration)
└── GameTimer (elapsed time)
```

**Benefits:**
- Easier to understand and maintain
- Better reusability
- Easier to test
- Better performance optimization
- Clear separation of concerns

### 5. Bot AI Architecture

Three-tier difficulty system:

**Easy (Random)**
- Random move selection
- Good for beginners

**Medium (Greedy)**
- Maximizes immediate piece flips
- Reasonable challenge

**Hard (Strategic)**
- Corner prioritization (corners can't be flipped)
- Edge control
- Mobility reduction (limits opponent options)
- Multi-factor evaluation

**Future Enhancements:**
- Minimax with alpha-beta pruning
- Opening book strategies
- Endgame databases
- Machine learning models

## Extensibility Examples

### Adding Online Multiplayer

```typescript
class NetworkPlayer extends Player {
  private socket: WebSocket;

  async getNextMove(board: Board, validMoves: Position[]): Promise<Position> {
    // Send board state to opponent
    this.socket.send(JSON.stringify({ board, validMoves }));

    // Wait for their move
    return new Promise((resolve) => {
      this.socket.onmessage = (msg) => resolve(JSON.parse(msg.data));
    });
  }
}
```

### Adding Move Undo/Redo

```typescript
// In Redux slice
interface GameState {
  // ... existing fields
  history: Board[];
  historyIndex: number;
}

// New actions
undoMove: (state) => {
  if (state.historyIndex > 0) {
    state.historyIndex--;
    state.board = state.history[state.historyIndex];
  }
},
redoMove: (state) => {
  if (state.historyIndex < state.history.length - 1) {
    state.historyIndex++;
    state.board = state.history[state.historyIndex];
  }
}
```

### Adding Game Variants

```typescript
enum GameVariant {
  CLASSIC,
  QUICK_START,    // More starting pieces
  REVERSE,        // Lowest score wins
  RANDOM_START,   // Random initial positions
  TIMED_TURNS,    // Time limit per turn
}

// Update initialization
export const createInitialBoard = (variant: GameVariant): Board => {
  switch (variant) {
    case GameVariant.QUICK_START:
      // Create 6-piece starting position
    case GameVariant.RANDOM_START:
      // Randomize starting positions
    // ...
  }
}
```

### Adding Analytics

```typescript
// Middleware for Redux
const analyticsMiddleware = (store) => (next) => (action) => {
  // Track user actions
  if (action.type === 'game/makeMove') {
    analytics.track('move_made', {
      position: action.payload,
      gameMode: store.getState().game.gameMode,
    });
  }
  return next(action);
};
```

## Technology Justification

### Why Vite?
- 10-100x faster than CRA in development
- Better production builds
- Native ES modules
- Future-proof

### Why Redux Toolkit?
- Industry standard for complex state
- Excellent DevTools
- Built-in best practices
- Easy to add middleware

### Why TypeScript?
- Catches bugs at compile time
- Better IDE support
- Self-documenting
- Easier refactoring

### Why Tailwind CSS?
- Faster development
- Smaller bundle size
- Consistent design system
- Industry standard

## File Structure

```
src/
├── components/          # React UI components
│   ├── Board.tsx       # 8x8 game board
│   ├── Cell.tsx        # Individual cell with piece
│   ├── ScoreDisplay.tsx
│   ├── GameControls.tsx
│   ├── GameStatus.tsx
│   └── GameTimer.tsx
├── hooks/              # Custom React hooks
│   └── useBotPlayer.ts # Automatic bot move handling
├── models/             # Business logic classes
│   └── Player.ts       # Abstract player + implementations
├── store/              # Redux state management
│   ├── index.ts        # Store setup
│   ├── gameSlice.ts    # Game state & actions
│   └── hooks.ts        # Typed hooks
├── types/              # TypeScript definitions
│   └── index.ts        # Core type definitions
├── utils/              # Pure utility functions
│   └── gameLogic.ts    # Game rules implementation
├── App.tsx             # Root component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Performance Considerations

### Current Optimizations
- Pure functions enable memoization
- Component composition for targeted re-renders
- Redux Toolkit's Immer for efficient immutability

### Future Optimizations
- React.memo for expensive components
- useMemo/useCallback for calculations
- Web Workers for advanced AI
- Virtual scrolling for move history

## Testing Strategy

### Unit Tests
- Game logic functions (pure, isolated)
- Player classes (mockable)
- Redux reducers (deterministic)

### Integration Tests
- Redux actions and state updates
- Component interactions
- Bot decision making

### E2E Tests
- Complete game flows
- All game modes
- Edge cases

## Business Value

### Implemented Features
- Multiple game modes
- Three AI difficulty levels
- Real-time gameplay
- Professional UI

### Monetization Potential
- Premium AI opponents
- Custom themes/skins
- Tournament mode
- Analysis tools
- Daily challenges

### Marketing Features
- Social sharing
- Achievements
- Leaderboards
- Friend invites

## Conclusion

This architecture prioritizes:
1. **Extensibility** - Easy to add features
2. **Maintainability** - Clean, organized code
3. **Testability** - Pure functions and clear interfaces
4. **Performance** - Optimized for React rendering
5. **Business Value** - Built for growth

The abstract player system is the key innovation that makes this codebase ready for future requirements.
