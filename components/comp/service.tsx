import { BridgeIcon, CheckIcon, ExchangeIcon, SparkleIcon, ToncoinIcon } from "@/lib/icons"
import { User } from "lucide-react"
import Link from "next/link"
 // Placeholder icons

export function DecentralizedFinance() {
  return (
    <section className="py-20 px-4 ">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold  text-center mb-12 text-balance">
          Unlocking freedom with <br /> Decentralized Finance
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-start">
            <ToncoinIcon className="h-8 w-8 text-[#0098EA] mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ All Type of Affidavit</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Building Plan Approval</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ EC, CC, Copy Apply</h3>
            <p className="text-gray-600 mb-4">Use Toncoin to participate in network security.</p>
            <Link href="#" className="text-[#0098EA] font-medium flex items-center">
              Learn more
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-start">
            <ExchangeIcon className="h-8 w-8 text-[#0098EA] mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Legal Cirtificate Apply</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Cirtified Copy Apply</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Patta Apply</h3>
            <p className="text-gray-600 mb-4">Swap currencies on decentralized exchanges.</p>
            <Link href="#" className="text-[#0098EA] font-medium flex items-center">
            Learn more
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-start">
            <BridgeIcon className="h-8 w-8 text-[#0098EA] mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Spiral Binding</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Lamination</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Income Cirtificate</h3>
            <p className="text-gray-600 mb-4">Transfer your assets from other networks.</p>
            <Link href="#" className="text-[#0098EA] font-medium flex items-center">
            Learn more
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Card 4 */}
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-start">
            <CheckIcon className="h-8 w-8 text-[#0098EA] mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Cast Cirtificate</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Residance Cirtificate</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Marrige Cirtificate</h3>
            <p className="text-gray-600 mb-4">Directly and at low fees.</p>
            <Link href="#" className="text-[#0098EA] font-medium flex items-center">
            Learn more
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Card 5 */}
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-start">
            <SparkleIcon className="h-8 w-8 text-[#0098EA] mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ GST Filing</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Xerox</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Colour Print</h3>
            <p className="text-gray-600 mb-4">Apply your Cirtificate in just minutes.</p>
            <Link href="#" className="text-[#0098EA] font-medium flex items-center">
            Learn more
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Card 6 */}
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-start">
            <User className="h-8 w-8 text-[#0098EA] mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Tax Consultant</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Photo Copy</h3>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Form Apply</h3>
            <p className="text-gray-600 mb-4">Explore usage.</p>
            <Link href="#" className="text-[#0098EA] font-medium flex items-center">
              Learn more
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
