# Astryx 0.7.36 · common components

Generated from the installed CLI. Regenerate with `node scripts/generate-astryx-reference.mjs` after dependency upgrades.
Each line gives the named export, its module under `@astryxdesign/core/`, and selected props. ! means required.
Aliases are name suggestions only. Use the target's actual props.
Select → Selector, Textarea → TextArea, Input → TextInput, InputNumber → NumberInput, DatePicker → DateInput, Modal → Dialog, Progress → ProgressBar

## Layout

- `VStack from VStack` gap: 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10, children: ReactNode
- `HStack from HStack` gap: 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10, children: ReactNode
- `Grid from Grid` gap: 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10, children: ReactNode
- `GridSpan from Grid` children: ReactNode
- `Section from Section` variant: 'section' | 'transparent' | 'muted', children: ReactNode, dividers: Array<'top' | 'bottom' | 'start' | 'end'>, padding: 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10
- `FormLayout from FormLayout` children: ReactNode
- `Divider from Divider` label: ReactNode

## Content

- `Heading from Heading` level!: 1 | 2 | 3 | 4 | 5 | 6, children!: ReactNode
- `Text from Text` children!: ReactNode
- `Icon from Icon` icon!: IconName | NamespacedIconName | ComponentType<SVGProps>, label: string
- `Badge from Badge` label!: ReactNode
- `Card from Card` children: ReactNode, padding: 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10, variant: 'default' | 'transparent' | 'muted' | 'blue' | 'cyan' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'yellow', elevation: 'none' | 'low' | 'med' | 'high'
- `Avatar from Avatar` onClick: (e: MouseEvent) => void
- `AvatarGroup from AvatarGroup` children!: ReactNode
- `List from List` children!: ReactNode, density: 'compact' | 'balanced' | 'spacious', hasDividers: boolean, edge: 'padded' | 'flush' | 'outset' | 'bleed'
- `ListItem from List` label!: ReactNode, description: ReactNode, startContent: ReactNode, endContent: ReactNode, onClick: (e: MouseEvent) => void, align: 'center' | 'start' | 'first-line'
- `EmptyState from EmptyState` title!: string
- `ProgressBar from ProgressBar` label!: string, value: number

## Actions

- `Button from Button` label!: string, value: string | number | readonly string[], children: ReactNode, onClick: (e: MouseEvent) => void
- `IconButton from IconButton` label!: string, icon!: ReactNode, onClick: (e: MouseEvent) => void, value: string | number | readonly string[]
- `ButtonGroup from ButtonGroup` children!: ReactNode, label!: string
- `Link from Link` label: string, onClick: MouseEventHandler, children!: ReactNode
- `Dialog from Dialog` isOpen!: boolean, onOpenChange!: (isOpen: boolean) => unknown, children!: ReactNode
- `DialogHeader from Dialog` title!: ReactNode, onOpenChange: (isOpen: boolean) => unknown
- `BottomSheet from BottomSheet` isOpen: boolean, onOpenChange: (isOpen: boolean) => void, label!: string, children!: ReactNode

## Forms

- `TextInput from TextInput` label!: string, value!: string, onChange: (value: string, e: ChangeEvent<HTMLInputElement>) => void
- `NumberInput from NumberInput` label!: string, value!: number | null | undefined, onChange!: (value: number) => void
- `TextArea from TextArea` label!: string, value!: string, onChange: (value: string, e: ChangeEvent<HTMLTextAreaElement>) => void
- `Selector from Selector` label!: string, options!: SelectorOptionType[], value: string | null, onChange: (value: string | null) => void, onClick: (event: MouseEvent) => void
- `SelectorOption from Selector` label!: ReactNode
- `DateInput from DateInput` label!: string, value: ISODateString, onChange: (value: ISODateString | undefined) => void
- `Calendar from Calendar` value: ISODateString | DateRange | null, onChange: ((value: ISODateString, valueAsDate: Date) => void) | ((value: DateRange) => void)
- `Switch from Switch` label!: string, value!: boolean, onChange: (checked: boolean, e: ChangeEvent<HTMLInputElement>) => void
- `CheckboxInput from CheckboxInput` label!: string, value!: boolean | 'indeterminate', onChange: (checked: boolean, e: ChangeEvent<HTMLInputElement>) => void

## Navigation

- `SegmentedControl from SegmentedControl` value!: string, onChange!: (value: string) => void, label!: string, children!: ReactNode
- `SegmentedControlItem from SegmentedControl` value!: string, label!: string
- `TabList from TabList` value!: string, onChange!: (value: string) => void, children!: ReactNode
- `Tab from TabList` value!: string, label!: string
