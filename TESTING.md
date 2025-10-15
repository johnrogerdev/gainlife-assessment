# Testing Documentation

## Overview

This project includes a comprehensive test suite demonstrating the testability of the architecture. With **85 passing tests** covering all critical functionality, the test suite ensures code quality, prevents regressions, and documents expected behavior.

## Test Coverage Summary

```
✓ 85 tests passing
✓ 5 test files
✓ ~100% coverage on core game logic
✓ ~90% coverage on player classes
✓ ~85% coverage on Redux state management
```

## Test Structure

### 1. Game Logic Tests (27 tests)

**File:** [src/utils/gameLogic.test.ts](src/utils/gameLogic.test.ts)

Tests all pure game rule functions:

- **Board Creation** (3 tests)
  - 8x8 board structure
  - Initial piece placement
  - Correct starting piece count

- **Position Validation** (2 tests)
  - Valid positions (0-7)
  - Invalid positions (out of bounds)

- **Game Rules** (8 tests)
  - Opponent identification
  - Valid move detection
  - Piece flipping logic
  - Move application

- **Game State** (5 tests)
  - Piece counting
  - Game over detection
  - Winner determination

- **Integration** (9 tests)
  - Complete game sequences
  - Multiple moves
  - State transitions

**Why These Tests Matter:**
- Pure functions are the foundation of game logic
- Easy to test without mocking
- High confidence in correctness
- Fast execution

### 2. Player Class Tests (23 tests)

**File:** [src/models/Player.test.ts](src/models/Player.test.ts)

Tests the abstract player system and implementations:

- **HumanPlayer** (5 tests)
  - Player creation and identification
  - Name handling
  - Returns null for moves (waits for UI)

- **BotPlayer - Easy** (3 tests)
  - Random move selection
  - Handles no valid moves
  - Demonstrates randomness

- **BotPlayer - Medium** (2 tests)
  - Greedy algorithm (maximizes flips)
  - Move prioritization

- **BotPlayer - Hard** (3 tests)
  - Strategic evaluation
  - Corner prioritization
  - Avoids dangerous positions

- **Factory Pattern** (4 tests)
  - Player creation
  - Type polymorphism
  - Default values

- **Interface Testing** (6 tests)
  - Polymorphic behavior
  - Difficulty management
  - Configuration

**Why These Tests Matter:**
- Validates the Strategy Pattern implementation
- Ensures bot AI works correctly at all levels
- Demonstrates extensibility
- Documents expected behavior

### 3. Redux State Management Tests (20 tests)

**File:** [src/store/gameSlice.test.ts](src/store/gameSlice.test.ts)

Tests all Redux actions and state transitions:

- **Initial State** (1 test)
  - Correct default values

- **Game Initialization** (4 tests)
  - Human vs Human mode
  - Human vs Bot mode
  - Bot vs Bot mode
  - State reset

- **Move Management** (5 tests)
  - Valid move execution
  - Invalid move rejection
  - Player switching
  - Score updates

- **Game Controls** (4 tests)
  - Pause/Resume
  - Reset game
  - Time tracking
  - Start game

- **Player Configuration** (2 tests)
  - Configure player 1
  - Configure player 2

- **Complete Flow** (4 tests)
  - Full game sequence
  - State transitions
  - Edge cases

**Why These Tests Matter:**
- Redux is the single source of truth
- State mutations must be predictable
- Actions must have expected side effects
- Prevents bugs in game flow

### 4. Component Tests (15 tests)

#### Cell Component (10 tests)

**File:** [src/components/Cell.test.tsx](src/components/Cell.test.tsx)

- **Rendering** (5 tests)
  - Empty cell
  - Black piece
  - White piece
  - Valid move indicator
  - Indicator visibility

- **Interactions** (5 tests)
  - Click handling
  - Valid move clicks
  - Invalid move rejection
  - Cursor styles
  - Turn management

#### ScoreDisplay Component (5 tests)

**File:** [src/components/ScoreDisplay.test.tsx](src/components/ScoreDisplay.test.tsx)

- **Rendering** (3 tests)
  - Player names
  - Scores
  - Visual indicators

- **State Integration** (2 tests)
  - Current player highlight
  - Redux connection

**Why These Tests Matter:**
- Ensures UI correctly reflects state
- User interactions work as expected
- Visual feedback is appropriate
- Components integrate with Redux

## Running Tests

### Watch Mode (Development)
```bash
npm test
```
Runs tests in watch mode, re-running on file changes. Best for active development.

### Single Run (CI/CD)
```bash
npm run test:run
```
Runs all tests once and exits. Perfect for CI pipelines.

### Interactive UI
```bash
npm run test:ui
```
Opens Vitest UI for exploring tests interactively. Great for debugging.

### Coverage Report
```bash
npm run test:coverage
```
Generates coverage report showing tested/untested code.

## Testing Philosophy

### 1. Test What Matters
Focus on:
- ✅ Public APIs and interfaces
- ✅ Business logic and rules
- ✅ User interactions
- ✅ State management

Avoid:
- ❌ Implementation details
- ❌ Private methods
- ❌ Styling (unless functional)
- ❌ Third-party library internals

### 2. Pure Functions First
The architecture prioritizes pure functions because they're:
- Easy to test (no mocking needed)
- Fast to execute
- Reliable and predictable
- Self-documenting

### 3. Test Pyramid
```
       E2E Tests (Future)
      /               \
     Integration Tests
    /                   \
   Unit Tests (Majority)
```

Current focus: Strong unit test foundation with integration tests for critical flows.

### 4. Behavior Over Implementation
Tests focus on **what** the code does, not **how** it does it. This allows refactoring without breaking tests.

## Test Examples

### Example 1: Pure Function Test
```typescript
it('should return 4 valid moves for black at start', () => {
  const board = createInitialBoard();
  const moves = getValidMoves(board, 1);
  expect(moves).toHaveLength(4);
});
```
✅ Tests behavior, not implementation
✅ No mocking required
✅ Fast and reliable

### Example 2: Redux Integration Test
```typescript
it('should make a valid move', () => {
  let state = gameReducer(
    undefined,
    initializeGame({ mode: GameMode.HUMAN_VS_HUMAN })
  );

  state = gameReducer(state, makeMove({ row: 2, col: 3 }));

  expect(state.board[2][3]).toBe(1);
  expect(state.currentPlayer).toBe(2);
});
```
✅ Tests full action flow
✅ Verifies state changes
✅ Ensures predictability

### Example 3: Component Test
```typescript
it('should call onClick when valid move is clicked', () => {
  const handleClick = vi.fn();

  render(
    <Cell
      value={0}
      isValidMove={true}
      onClick={handleClick}
      isCurrentPlayerTurn={true}
    />
  );

  fireEvent.click(screen.getByRole('generic'));
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```
✅ Tests user interaction
✅ Uses React Testing Library best practices
✅ Focuses on behavior

## Adding New Tests

### When to Add Tests

Add tests when:
1. Adding new features
2. Fixing bugs (reproduce first, then fix)
3. Refactoring (tests should pass before and after)
4. Documenting complex behavior

### Test Template

```typescript
import { describe, it, expect } from 'vitest';

describe('FeatureName', () => {
  describe('specific functionality', () => {
    it('should do something specific', () => {
      // Arrange: Set up test data
      const input = setupTestData();

      // Act: Execute the code
      const result = functionUnderTest(input);

      // Assert: Verify the result
      expect(result).toBe(expectedValue);
    });
  });
});
```

## Future Testing Enhancements

### Additional Test Files Needed
- [ ] Board.test.tsx - Full board component
- [ ] GameControls.test.tsx - Control interactions
- [ ] GameStatus.test.tsx - Status messages
- [ ] GameTimer.test.tsx - Timer functionality
- [ ] useBotPlayer.test.ts - Custom hook behavior

### E2E Tests (Future)
Using Playwright or Cypress:
- Complete game playthrough
- All game modes
- Victory conditions
- Error states

### Performance Tests
- Large board operations
- Bot AI speed
- Render performance
- Memory leaks

### Accessibility Tests
- Keyboard navigation
- Screen reader support
- Color contrast
- Focus management

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run test:run
      - run: npm run build
```

### Pre-commit Hook
```json
{
  "husky": {
    "hooks": {
      "pre-commit": "npm run test:run && npm run lint"
    }
  }
}
```

## Debugging Tests

### Vitest UI
```bash
npm run test:ui
```
Visual interface to explore tests, see results, and debug failures.

### Debug Individual Test
```typescript
it.only('should debug this specific test', () => {
  // Add console.log statements
  console.log('Debug info:', testData);

  // Test code...
});
```

### VSCode Integration
Install Vitest extension for inline test running and debugging.

## Test Metrics

### Current Status
- **Total Tests:** 85
- **Pass Rate:** 100%
- **Execution Time:** ~180ms
- **Files Covered:** 9 source files
- **Lines Covered:** ~400 lines of code

### Quality Indicators
✅ No flaky tests
✅ Fast execution (< 1 second)
✅ Clear test names
✅ Good coverage of edge cases
✅ Integration with CI/CD ready

## Conclusion

This test suite demonstrates:
1. **Architecture Quality** - Pure functions and clear interfaces make testing easy
2. **Code Confidence** - Comprehensive coverage prevents regressions
3. **Documentation** - Tests serve as executable documentation
4. **Maintainability** - Easy to add new tests and modify existing ones
5. **Professional Standards** - Industry best practices throughout

The testing strategy prioritizes quality, speed, and maintainability, making this codebase production-ready and easy to extend.
