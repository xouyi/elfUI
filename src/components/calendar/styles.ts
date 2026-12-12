/** Layout of the month grids and the header, shared by the single and the range calendar. */
export const calendarMonthsClass = 'flex flex-col gap-4 sm:flex-row'
export const calendarGridClass = 'w-full border-collapse space-y-1'
export const calendarHeadCellClass = 'w-9 rounded-md text-[0.8rem] font-normal text-muted-foreground'
export const calendarCellClass = 'relative p-0 text-center text-sm focus-within:relative focus-within:z-20'

/** Classes shared by the day buttons. Selected, today, outside, disabled and unavailable states come from the Reka `data-*` attributes. */
export const calendarDayClass = 'inline-flex size-9 items-center justify-center rounded-md border border-transparent p-0 text-sm font-normal tabular-nums whitespace-nowrap transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-[today]:border-primary data-[outside-view]:text-muted-foreground data-[disabled]:pointer-events-none data-[disabled]:text-muted-foreground data-[disabled]:opacity-50 data-[unavailable]:pointer-events-none data-[unavailable]:text-destructive-text data-[unavailable]:line-through motion-reduce:transition-none'

/** A single selected day. */
export const calendarSelectedClass = 'data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary-hover data-[selected]:hover:text-primary-foreground'

/** The days between the ends of a range are tinted; the two ends use the primary colour. */
export const calendarRangeClass = 'data-[selected]:rounded-none data-[selected]:bg-accent data-[selected]:text-accent-foreground data-[selection-start]:rounded-s-md data-[selection-end]:rounded-e-md data-[selection-start]:bg-primary data-[selection-start]:text-primary-foreground data-[selection-end]:bg-primary data-[selection-end]:text-primary-foreground data-[selection-start]:hover:bg-primary-hover data-[selection-end]:hover:bg-primary-hover data-[selection-start]:hover:text-primary-foreground data-[selection-end]:hover:text-primary-foreground data-[highlighted]:rounded-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[unavailable]:data-[selected]:bg-transparent'
