import { Link } from "lib/transition"

import { PageRoutes } from "@/lib/pageroutes"
import { buttonVariants } from "@/components/ui/button"

export default function Home() {
  return (
    <section className="flex min-h-[86.5vh] flex-col items-center justify-center px-2 py-8 text-center">
      <h1 className="mb-4 text-4xl font-bold sm:text-7xl">Devhooks Docs</h1>
      <p className="text-foreground mb-8 max-w-[600px] sm:text-base">
        Learn how to test, inspect, and deliver webhooks reliably with Devhooks. 
        Whether you&apos;re integrating M-Pesa, Paystack, Stripe, or custom APIs—this is your guide to building, debugging, and shipping with confidence.
      </p>

      <div className="flex items-center gap-5">
        <Link
          href={`/docs${PageRoutes[0].href}`}
          className={buttonVariants({ className: "px-6", size: "lg" })}
        >
          Get Started
        </Link>
      </div>
    </section>
  )
}

