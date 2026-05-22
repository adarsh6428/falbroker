# QuoteCard Component Refactoring Plan

## Overview

Refactoring [QuoteCard.tsx](./components/QuoteCard.tsx) from 877 lines to ~150-200 lines by extracting hooks and sub-components.

## Current Issues

- 877 lines (too large)
- 10+ useState hooks
- Long functions (100+ lines)
- Excessive comments
- Multiple responsibilities
- Difficult to test

## Strategy: Hybrid Approach (5 Hooks)

Balance modularity with pragmatism by grouping related concerns while keeping complex logic isolated.

## Implementation Checklist

### Phase 1: Utilities ✅
- [x] `utils/getPolicyNCDPercent.ts` - Extract NCD percent from API response

### Phase 2: Core Hooks  ✅ (1/2)
- [x] `hooks/useQuoteCardState.ts` - Quote + cover state management (~100-150 lines)
  - Local quote synchronization with parent
  - Selected cover IDs tracking
  - Covers for calculation state
  - Reset cover to original utility

- [ ] `hooks/useCoverDependencies.ts` - Dependency management (~200-250 lines)
  - Compute cover dependencies (memoized)
  - Dependency values and display values state
  - Handle dependency value changes with price updates
  - Auto-populate defaults on cover selection

### Phase 3: Integration Hooks
- [ ] `hooks/useDeductibleManagement.ts` - Deductible with API (~80-100 lines)
  - Deductible state and initialization
  - User change tracking (ref)
  - Handle deductible change with API call
  - Integration with existing `useUpdateDeductible` hook
  - Click outside handler for dropdown

- [ ] `hooks/useQuoteCardData.ts` - Calculations & transformations (~200-250 lines)
  - Adjusted pricing calculation (memoized)
  - API response builder for submission
  - Policy data mapping for details view
  - NCD percent extraction (uses getPolicyNCDPercent util)

- [ ] `hooks/useQuoteCardSubmit.ts` - Submission handler (~60-80 lines)
  - Submit handler with payload building
  - Integration with existing `useSubmitQuote` hook
  - Navigation to quotation page
  - Loading state management

### Phase 4: UI Sub-Components
- [ ] `components/CompareCheckbox.tsx` - Compare checkbox (lines 568-580)
- [ ] `components/QuoteCardHeader.tsx` - Logo, name, badges, sum insured (lines 582-623)
- [ ] `components/QuoteCardPricing.tsx` - Pricing breakdown (lines 625-649)
- [ ] `components/QuoteCardActions.tsx` - CTA buttons (lines 651-712)
- [ ] `components/DeductibleSelector.tsx` - Deductible dropdown (lines 714-815)
- [ ] `components/CoversSection.tsx` - Covers accordion wrapper (lines 817-862)

### Phase 5: Main Component Refactoring
- [ ] Refactor `components/QuoteCard.tsx` - Orchestrate hooks and sub-components
  - Import all new hooks and components
  - Wire everything together
  - Remove old implementation code
  - Clean up unnecessary comments
  - Verify all functionality preserved

### Phase 6: Testing & Verification
- [ ] Test deductible changes trigger API and update pricing
- [ ] Test cover selection updates pricing correctly
- [ ] Test dependency questions appear and update prices
- [ ] Test quote submission builds correct payload
- [ ] Test state synchronization with parent updates
- [ ] Test translations work (en/ar)
- [ ] Test loading states display correctly

## Hook Details

### 1. useQuoteCardState
**Lines:** 64-99, 171-173, 186-189
**Responsibilities:**
- Local quote state synchronization
- Selected cover IDs management
- Covers for calculation state
- Reset cover utility

**Returns:**
```typescript
{
  localQuote, setLocalQuote,
  selectedCoverIds, setSelectedCoverIds,
  coversForCalc, setCoversForCalc,
  resetCoverToOriginal
}
```

### 2. useCoverDependencies
**Lines:** 176-184, 192-212, 215-268, 277-368
**Responsibilities:**
- Compute cover dependencies from API
- Manage dependency values (actual + display)
- Handle dependency value changes
- Update cover prices based on selections
- Auto-populate defaults when cover selected

**Returns:**
```typescript
{
  dependencyValues,
  dependencyDisplayValues,
  coverDependencies,
  handleDependencyValueChange,
  autoPopulateDependencies,
  clearDependencies
}
```

### 3. useDeductibleManagement
**Lines:** 66-67, 96-99, 102-117, 164-168, 408-436
**Responsibilities:**
- Deductible state initialization
- User manual change tracking
- Handle deductible change with VACPD API
- Sync deductible from quote updates
- Click outside handler

**Returns:**
```typescript
{
  deductible,
  handleDeductibleChange,
  isUpdatingDeductible,
  deductibleRef
}
```

### 4. useQuoteCardData
**Lines:** 119-161, 438-457, 459-462, 464-564
**Responsibilities:**
- Calculate adjusted pricing with coverages
- Build current API response for submission
- Map quote data to policy details format
- Extract NCD percent

**Returns:**
```typescript
{
  adjustedPricing,
  currentApiResponse,
  policyData,
  ncdPercent
}
```

### 5. useQuoteCardSubmit
**Lines:** 653-689
**Responsibilities:**
- Handle quote submission
- Build payload with buildSubmitQuotePayload
- Call SUQD API
- Navigate to quotation page with state

**Returns:**
```typescript
{
  handleSubmit,
  isSubmitting
}
```

## Component Details

### 1. CompareCheckbox (Lines 568-580)
Simple checkbox for adding quote to comparison.

**Props:**
```typescript
{
  quoteId: string
  isSelected: boolean
  onCompare?: (id: string, checked: boolean) => void
}
```

### 2. QuoteCardHeader (Lines 582-623)
Company logo, name, insurance name, badges, sum insured.

**Props:**
```typescript
{
  quote: QuoteData
  language: string
}
```

### 3. QuoteCardPricing (Lines 625-649)
Displays basic premium, NCD, VAT.

**Props:**
```typescript
{
  adjustedPricing: {
    updatedBasePremium: number
    vat: number
  }
  ncdPercent?: number
  noClaimDiscount: number
}
```

### 4. QuoteCardActions (Lines 651-712)
"Insure Now" and "View Policy Details" buttons.

**Props:**
```typescript
{
  onSubmit: () => Promise<void>
  onViewDetails: () => void
  isSubmitting: boolean
  isUpdatingDeductible: boolean
  totalPremium: number
}
```

### 5. DeductibleSelector (Lines 714-815)
Dropdown for deductible selection with loading state.

**Props:**
```typescript
{
  deductible: number
  isOpen: boolean
  onToggle: (isOpen: boolean) => void
  onChange: (value: number) => Promise<void>
  options: ProductKeywordValue[] | undefined
  isLoading: boolean
  deductibleRef: React.RefObject<HTMLDivElement>
  hasDeductible: boolean
}
```

### 6. CoversSection (Lines 817-862)
Accordion wrapper for covers list using existing CoverItem component.

**Props:**
```typescript
{
  covers: CoverItem[]
  selectedCoverIds: Set<string>
  onToggle: (coverId: string, selected: boolean) => void
  coverDependencies: Record<string, KeywordConfig[]>
  dependencyValues: Record<string, Record<string, string>>
  onDependencyChange: (
    coverId: string,
    keyword: string,
    value: string,
    display?: { en: string; ar: string }
  ) => void
  keywordValues: any
  quoteId: string
}
```

## Comment Cleanup Guidelines

**Remove:**
- Comments that restate code
- Obvious React patterns
- Variable purpose explanations (if name is clear)

**Keep:**
- Complex business logic explanations
- Non-obvious API requirements
- Gotchas and edge cases
- "Why" explanations

## Bug Fixes to Include

While preserving business logic:
- ✅ Ensure proper cleanup in useEffect hooks
- ✅ Fix dependency arrays for stale closures
- ✅ Add defensive null checks
- ✅ Ensure loading states properly managed

## Success Criteria

1. ✅ QuoteCard.tsx reduced to ~150-200 lines
2. ✅ All hooks follow single responsibility
3. ✅ Sub-components focused and reusable
4. ✅ No functionality broken
5. ✅ Comments meaningful and concise
6. ✅ Code follows project patterns
7. ✅ All interactions work correctly
8. ✅ Easier to understand and maintain

## Critical Files

- **Main:** [QuoteCard.tsx](./components/QuoteCard.tsx)
- **Hooks:** [useSubmitQuote.ts](./hooks/useSubmitQuote.ts), [useUpdateDeductible.ts](./hooks/useUpdateDeductible.ts)
- **Utils:** [utils.ts](./utils.ts)
- **Reference:** [CoverItem.tsx](./components/CoverItem.tsx)

## Implementation Order

1. ✅ Utils first (no dependencies)
2. ✅ Core hooks (minimal dependencies)
3. ⏳ Integration hooks (use existing hooks)
4. ⏳ UI components (can be parallel)
5. ⏳ Main component refactor
6. ⏳ Test and verify

---

**Status:** Phase 1 complete, Phase 2 in progress
**Next:** Complete useCoverDependencies hook
