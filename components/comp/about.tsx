import {
  AlignHorizontalDistributeCenter,
  CircleAlert,
  User,
} from "lucide-react";
import { Button } from "../ui/button";

export function ToncoinInfo() {
  return (
    <section className="py-20 px-4 ">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between">
        <div className="lg:w-1/2 lg:pr-12 text-center lg:text-left">
          <h2 className="text-4xl font-extrabold  text-balance">
            Work with the best
          </h2>
          <p className="mt-6 text-lg  text-balance">
            We stand at top 25. It is used for network operations, transactions,
            games or collectibles .
          </p>
          <Button className="mt-8  rounded-full px-8 py-3 text-base font-medium">
            Get In Touch
          </Button>
        </div>
        <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
          <div className="bg-gray-50 p-8 rounded-lg shadow-sm w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <span className="text-xl font-bold text-gray-900">
                  <CircleAlert />
                  Report Card
                </span>
              </div>
              {/* <span className="text-2xl font-bold text-gray-900">$2.79</span> */}
            </div>
            <div className="grid grid-cols-2 gap-4 text-gray-600">
              <div>
                <AlignHorizontalDistributeCenter />
                <p className="text-sm">Rank</p>
                <p className="text-lg font-semibold text-gray-900">#21</p>
              </div>
              <div>
                <User />
                <p className="text-sm">Clients</p>
                <p className="text-lg font-semibold text-gray-900">300+</p>
              </div>
              {/* <div>
                <p className="text-sm">Ongoing</p>
                <p className="text-lg font-semibold text-gray-900">24+</p>
              </div> */}
            </div>
            <p className="mt-6 text-xs text-gray-500 text-center">
              Powered by Gov. Legally approved by Gov.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
