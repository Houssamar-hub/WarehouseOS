import { Warehouse } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">

      <div className="bg-blue-600 p-3 rounded-xl">
        <Warehouse className="text-white" size={26} />
      </div>

      <div>
        <h1 className="font-bold text-xl text-slate-900">
          WarehouseOS
        </h1>

        <p className="text-sm text-slate-500">
          Inventory Management
        </p>
      </div>

    </div>
  );
}