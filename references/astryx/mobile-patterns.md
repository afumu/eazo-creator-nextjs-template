# Mobile patterns · Astryx

Optional sketches. Borrow a detail, combine patterns, or ignore them all.
Read just the relevant heading. Each example is a TSX fragment inside a client
component. Bind names to real data and handlers, localize copy and keep existing
providers. Import named components from `@astryxdesign/core/<Name>`, except
`ListItem` from `List` and `SegmentedControlItem` from `SegmentedControl`.

## P01 · Grouped records

For a pantry, a section label and aligned rows may be enough. A description
like “Expires today” still conveys urgency without color. For long inventories
consider compact rows if tap targets remain comfortable.

```tsx
<Section padding={4}>
  <VStack gap={2}>
    <Heading level={2}>Use soon</Heading>
    <List edge="flush" hasDividers>
      {foods.map(food => (
        <ListItem key={food.id} label={food.name} description={food.expiry}
          endContent={<Text>{food.quantity}</Text>} />
      ))}
    </List>
  </VStack>
</Section>
```

## P02 · Amounts and transactions

For a small collection of trips, a single flat surface keeps the first entry
visible even before there are row dividers. Include currency in the formatted
amount. For a full ledger consider plain rows or a table.

```tsx
<VStack gap={2}>
  <Heading level={2}>My trips</Heading>
  <Card padding={4}>
    <List hasDividers edge="flush" density="balanced">
      {trips.map(trip => (
        <ListItem key={trip.id} label={<Text weight="semibold">{trip.title}</Text>}
          description={trip.memberAndBillSummary}
          endContent={<Text weight="semibold">{trip.formattedTotal}</Text>}
          onClick={() => openTrip(trip.id)} />
      ))}
    </List>
  </Card>
</VStack>
```

## P03 · Checklist

A single labeled checkbox owns the interaction. Avoid nesting it in another
clickable control. Use the description for context such as the assignee.

```tsx
<List hasDividers>
  {tasks.map(task => (
    <ListItem key={task.id} label={
      <CheckboxInput label={task.title} description={task.owner}
        value={task.done} onChange={done => setDone(task.id, done)} />
    } />
  ))}
</List>
```

## P04 · Summary

Keep related figures together. Stack them vertically if large amounts or
localized labels need more room.

```tsx
<Card padding={4}>
  <HStack hAlign="between" gap={4}>
    <VStack gap={1}>
      <Text color="secondary">Total spent</Text>
      <Heading level={2}>{total}</Heading>
    </VStack>
    <VStack gap={1}>
      <Text color="secondary">Per person</Text>
      <Heading level={2}>{perPerson}</Heading>
    </VStack>
  </HStack>
</Card>
```

## P05 · Image and progress

Only when setup provided `data.hero`, import `HeroCard` from
`@/components/hero-card`. Use a positive goal and consistent units. Without
artwork, the same information can sit directly in the page.

```tsx
<HeroCard>
  <Text>This week</Text>
  <Heading level={2} type="display-3">{distanceLabel}</Heading>
  <ProgressBar label={goalLabel} value={Math.min(distance, goal)} max={goal} />
</HeroCard>
```

## P06 · Two views of one dataset

Keep navigation steady as the body changes. Use the active value to render
a matching view including its own empty state.

```tsx
<VStack gap={3}>
  <SegmentedControl label="Trip view" value={view} onChange={setView}>
    <SegmentedControlItem value="expenses" label="Expenses" />
    <SegmentedControlItem value="balances" label="Settle up" />
  </SegmentedControl>
  <Section>{view === "expenses" ? expenseRows : balances}</Section>
</VStack>
```

## P07 · Shared responsibility

Use a short participant preview alongside readable names. A separate action
avoids a second click target inside a clickable row.

```tsx
<VStack gap={2}>
  <AvatarGroup>
    {members.slice(0, 3).map(m => <Avatar key={m.id} name={m.name} />)}
  </AvatarGroup>
  <List edge="flush">
    <ListItem label={itemName} description={assigneeNames}
      endContent={<Button label="Assign" variant="secondary" onClick={assign} />} />
  </List>
</VStack>
```

## P08 · Search and filter

For a narrow screen, keep the search field wide. Derive results from both
values. Distinguish no matches from an empty collection.

```tsx
<VStack gap={3}>
  <TextInput type="search" label="Search" value={query} onChange={setQuery} />
  <Selector label="Location" value={locationId} onChange={setLocationId}
    options={locations} hasClear />
  <List hasDividers>
    {matches.map(m => <ListItem key={m.id} label={m.name} description={m.location} />)}
  </List>
</VStack>
```

## P09 · Short form

Use visible labels and localized units. Preserve the draft when validation fails.

```tsx
<FormLayout>
  <TextInput label="Expense" value={title} onChange={setTitle} />
  <NumberInput label={amountLabel} value={amount} min={0} onChange={setAmount} />
</FormLayout>
```

## P10 · Edit in place

A short sheet keeps context behind an edit. Open with the existing value,
discard an unconfirmed draft on dismissal and close after saving succeeds.

```tsx
<BottomSheet label="Rename trip" isOpen={open} onOpenChange={changeOpen}>
  <FormLayout>
    <TextInput label="Trip name" value={draft} onChange={setDraft} />
    <Button label="Save" onClick={saveName} isDisabled={!draft.trim()} />
  </FormLayout>
</BottomSheet>
```

## P11 · First use

Give a useful next step and avoid repeating an action already on screen.

```tsx
<EmptyState title="No expenses yet" description="Add the first bill to start splitting."
  actions={<Button label="Add expense" onClick={addExpense} />} />
```

## P12 · Agent recommendation

Show the evidence behind a suggestion. Offer reversible choices with
specific labels. Use separate stacked actions for long translations.

```tsx
<Card padding={4}>
  <VStack gap={3}>
    <Heading level={2}>Possible duplicate</Heading>
    <Text>{comparison}</Text>
    <ButtonGroup label="Review duplicate">
      <Button variant="secondary" label="Keep both" onClick={keepBoth} />
      <Button label="Exclude one" onClick={reviewExclusion} />
    </ButtonGroup>
  </VStack>
</Card>
```
