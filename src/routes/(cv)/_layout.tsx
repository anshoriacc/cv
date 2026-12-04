import { Outlet, createFileRoute } from '@tanstack/react-router'
import { PrinterIcon } from '@phosphor-icons/react'

export const Route = createFileRoute('/(cv)/_layout')({
  component: CvLayout,
})

function CvLayout() {
  return (
    <>
      <div className="w-full pb-20 print:pb-0">
        <Outlet />
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] z-50 flex justify-center px-4 print:hidden">
        <button
          type="button"
          aria-label="Print resume"
          data-umami-event="Print resume"
          onClick={() => window.print()}
          className="bg-primary text-primary-foreground from-primary-lit to-primary hover:from-primary-hover shadow-float-primary active:shadow-float-pressed-primary active:from-primary focus-visible:ring-ring/50 pointer-events-auto flex h-10 cursor-pointer touch-manipulation items-center gap-2 rounded-xl bg-linear-to-b py-2 pr-4 pl-3.5 text-sm font-semibold transition-[transform,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] outline-none select-none focus-visible:ring-[3px] active:translate-y-px motion-reduce:transform-none motion-reduce:transition-none"
        >
          <PrinterIcon weight="duotone" aria-hidden="true" className="size-4" />
          <span>Print</span>
        </button>
      </div>
    </>
  )
}
