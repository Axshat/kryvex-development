import { Wallet } from "lucide-react";

const Wallets = ({ wallets }) => {
  if (!wallets || wallets.length === 0) {
    return (
      <div className="p-4 bg-app-surface border border-app-border rounded-xl text-app-text-muted text-sm font-medium">
        No wallets found
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {wallets.map((wallet, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between p-4 bg-app-surface border border-app-border rounded-xl shadow-md"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-app-gold-subtle rounded-lg border border-app-gold/15">
              <Wallet className="h-5 w-5 text-app-gold" />
            </div>
            <div>
              <p className="font-bold text-app-text">{wallet.type}</p>
              <p className="text-xs text-app-text-muted font-medium">{wallet.currency}</p>
            </div>
          </div>
          <p className="font-black text-app-text">
            {wallet.balance} {wallet.currency}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Wallets;
