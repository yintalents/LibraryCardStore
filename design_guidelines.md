# Library Card Wallet PWA - Design Guidelines

## Design Approach
**System**: Apple Human Interface Guidelines (iOS-native feel)
**Reference Inspiration**: Apple Wallet, Google Pay (card stacking and display patterns)
**Rationale**: Utility-focused app requiring familiar iOS patterns for immediate usability

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 210 100% 50% (iOS blue)
- Text: 0 0% 15%
- Border: 0 0% 90%

**Dark Mode:**
- Background: 0 0% 8%
- Surface: 0 0% 12%
- Primary: 210 100% 60%
- Text: 0 0% 95%
- Border: 0 0% 20%

### B. Typography
- **Primary Font**: SF Pro Display (system-ui fallback)
- **Headers**: 600 weight, 24-32px
- **Body**: 400 weight, 16px
- **Card Numbers**: Monospace (SF Mono, 'Courier New'), 18px
- **Barcode Labels**: 500 weight, 14px

### C. Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, and 8
- Card padding: p-6
- Section gaps: gap-4
- Screen margins: px-4 py-6
- Button height: h-12

### D. Component Library

**Card Stack View** (Main Screen):
- Stacked cards with slight rotation (-2deg to 2deg) for depth
- Active card scales to scale-105 with shadow-2xl
- Inactive cards appear behind with reduced opacity (opacity-60)
- Swipe gestures or tap to cycle through cards
- Empty state: Large icon (200px) with "Add Your First Card" message

**Library Card Component**:
- Rounded corners (rounded-2xl)
- Gradient backgrounds per library/card type
- Library logo/icon placement (top-left, 40px)
- Card holder name (top-right)
- Large card number display (center, monospace)
- Barcode generation area (bottom, full-width)

**Barcode Display View**:
- Full-screen modal with dark overlay
- White background for barcode visibility
- Brightness auto-adjustment indicator
- Card details above barcode
- "Tap to close" instruction below

**Add Card Form**:
- Floating action button (FAB) with + icon, bottom-right, fixed position
- Modal sheet slides up from bottom (iOS style)
- Input fields: Library Name, Card Number, Card Holder Name
- Barcode format selector (Code128, Code39, EAN13)
- Color picker for card background
- Save and Cancel buttons

**Navigation**:
- Bottom tab bar (if multi-section) or header with settings icon
- iOS-style navigation bar (44px height)
- Back buttons use iOS chevron-left icon

### E. Interactions

**Gestures**:
- Swipe left/right to navigate between cards
- Pull down to refresh (if syncing feature added)
- Long press on card for edit/delete options

**Animations** (Minimal, iOS-like):
- Card transitions: 300ms cubic-bezier(0.4, 0, 0.2, 1)
- Modal appearance: slide-up with backdrop fade
- Button taps: scale-95 feedback
- No continuous animations or auto-playing elements

### F. PWA-Specific Elements
- Add to Home Screen prompt (first visit)
- App icon: 512x512px, library card iconography
- Splash screen: Brand color background with app icon
- Status bar: Translucent with dynamic color
- Safe area handling for iPhone notch/island

### G. Barcode Requirements
- Library: JsBarcode (via CDN)
- Formats supported: CODE128, CODE39, EAN13
- Display width: 90% of screen width
- Height: 120px
- High contrast: Always black bars on white background
- Include human-readable number below barcode

### H. Data Persistence
- localStorage for card storage
- JSON structure: {id, libraryName, cardNumber, holderName, barcodeFormat, backgroundColor, createdAt}
- Export/Import functionality for backup

## Images
No hero images needed. App uses:
- Library logos (user uploaded or icon placeholders, 40x40px)
- Empty state illustration (simple line drawing of library card, 200x200px)
- App icon (library card with barcode motif)