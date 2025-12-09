# Event Planner App - How It Works

This document explains how the Event Planner React application is structured and how each component functions.

## Application Architecture

The app consists of three main React components:
1. **App.jsx** - Main container component managing all guest state
2. **GuestForm.jsx** - Form component for adding new guests
3. **GuestList.jsx** - Component that displays and manages the list of guests

## Component Breakdown

### App Component (`src/App.jsx`)

The App component is the root component that manages all guest data using React's `useState` hook. It maintains a single array of guest objects, where each guest has:
- `id`: Unique identifier (timestamp-based)
- `name`: Guest's name
- `email`: Guest's email
- `confirmed`: Boolean indicating if guest is confirmed
- `rsvp`: Boolean indicating RSVP status

**State Management:**
- `guests` state holds the entire array of guest objects
- All state updates use immutable patterns (creating new arrays/objects rather than mutating existing ones)

**Key Functions:**
- `addGuest()`: Creates a new guest object with a unique ID and adds it to the guests array
- `toggleConfirm()`: Finds a guest by ID and toggles their `confirmed` status
- `toggleRSVP()`: Finds a guest by ID and toggles their `rsvp` status
- `removeGuest()`: Filters out a guest by ID from the array
- `updateGuest()`: Updates a guest's name and/or email by ID

**State Batching Demonstration:**
The `useEffect` hook watches the `guests` array and logs whenever it changes. This demonstrates React's batching behavior - when multiple state updates occur in quick succession, React batches them together and the effect only runs once after all updates are processed.

**RSVP Summary:**
The component calculates summary statistics (total guests, confirmed/unconfirmed counts, RSVP yes/no counts) by filtering the guests array. These calculations happen on every render, ensuring the summary always reflects the current state.

### GuestForm Component (`src/GuestForm.jsx`)

This component handles the input form for adding new guests. It uses local state to manage the form inputs independently of the parent component.

**State Management:**
- `name`: Local state for the name input field
- `email`: Local state for the email input field

**Event Handling:**
- `onChange` handlers update the local state as the user types
- `onSubmit` handler prevents default form submission, validates that both fields have content, calls the parent's `onAddGuest` callback with the form data, and resets the form fields

**Props:**
- `onAddGuest`: Callback function passed from App component to add a new guest to the main state

### GuestList Component (`src/GuestList.jsx`)

This component renders the list of guests and handles all guest-related interactions. It contains a nested `GuestItem` component for rendering individual guests.

**Conditional Rendering:**
- If the guests array is empty, it displays an empty state message
- Otherwise, it maps over the guests array and renders a `GuestItem` for each guest

**GuestItem Sub-component:**
Each guest item has its own local state for managing edit mode:
- `isEditing`: Boolean to track if the guest is in edit mode
- `editName` and `editEmail`: Local state for editing guest details

**Features:**
- **Confirm/Unconfirm Button**: Calls `onToggleConfirm` callback to flip the confirmed status
- **RSVP Toggle**: Calls `onToggleRSVP` callback to flip the RSVP status. The button styling changes based on RSVP status (green for yes, red for no)
- **Edit Mode**: When clicked, switches to edit mode showing input fields. Save button calls `onUpdate` with the new values, Cancel resets the local edit state
- **Remove Button**: Calls `onRemove` callback to delete the guest from the list

**Styling Based on State:**
The guest item's CSS class changes based on the `confirmed` status:
- `confirmed` class (green background) when `guest.confirmed` is true
- `unconfirmed` class (orange background) when `guest.confirmed` is false

## React Concepts Demonstrated

### 1. Event Handling
- `onClick` handlers for buttons
- `onChange` handlers for input fields
- `onSubmit` handler for form submission

### 2. State Management with useState
- Component-level state in App for guests array
- Local state in GuestForm for form inputs
- Local state in GuestItem for edit mode

### 3. Props and Callbacks
- Parent-to-child data flow via props (guests array, guest objects)
- Child-to-parent communication via callback functions (onAddGuest, onToggleConfirm, etc.)

### 4. Immutable State Updates
All state updates create new objects/arrays:
- Adding: `[...prev, newGuest]` - spread operator creates new array
- Updating: `prev.map()` - creates new array with modified object
- Removing: `prev.filter()` - creates new array without the removed item

### 5. State Batching
React automatically batches multiple state updates that occur in the same event handler. The `useEffect` in App demonstrates this - if you toggle multiple guests quickly, you'll see the effect only runs once after all updates.

### 6. Two-Phase Rendering
State updates don't take effect immediately. When you call `setGuests()`, the state doesn't change until the next render. This is why logging state immediately after setting it shows the old value. The `useEffect` hook runs after the render, showing the updated state.

### 7. Conditional Rendering
- Empty state message when no guests exist
- Edit mode vs display mode in GuestItem
- Different button text based on confirmation status

### 8. useEffect Hook
Used in App component to log state changes, demonstrating when state updates actually take effect (after render, not immediately after setState call).

## Data Flow

1. **Adding a Guest:**
   - User types in GuestForm → local state updates
   - User submits → GuestForm calls `onAddGuest` prop
   - App's `addGuest` function creates new guest object
   - App updates `guests` state with new array
   - React re-renders → GuestList receives updated guests prop
   - New guest appears in the list

2. **Toggling RSVP:**
   - User clicks RSVP button in GuestItem
   - GuestItem calls `onToggleRSVP(guest.id)`
   - App's `toggleRSVP` finds guest by ID and creates new array with updated guest
   - App updates state → React re-renders
   - RSVP summary recalculates, button styling updates

3. **Editing a Guest:**
   - User clicks Edit → GuestItem sets `isEditing` to true (local state)
   - Input fields appear with current values
   - User modifies and clicks Save → calls `onUpdate` callback
   - App's `updateGuest` creates new array with updated guest object
   - State updates → component re-renders → edit mode exits

## Key React Patterns

- **Lifting State Up**: Guest data is managed in the App component (highest common ancestor) and passed down as props
- **Controlled Components**: All inputs are controlled by React state (value + onChange)
- **Key Prop**: Each guest item uses `key={guest.id}` for efficient React reconciliation
- **Function Composition**: Callback functions are passed down multiple levels (App → GuestList → GuestItem)

