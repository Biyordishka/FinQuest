import type { Route } from "./+types/home";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  RefreshCw, 
  Wallet, 
  History,
  ChevronRight,
  User,
  Bell
} from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "FinQuest - Главная" },
    { name: "description", content: "Управление инвестициями" },
  ];
}

// Mock data for the dashboard
const userName = "Birodyashechka";
const currentDate = new Date().toLocaleDateString("ru-RU", { 
  weekday: "long", 
  day: "numeric", 
  month: "long" 
});

const balanceData = {
  total: 10000,
  change: -568,
  changePercent: -5.38,
  period: "за сегодня"
};

const assets = [
  {
    id: 1,
    name: "ФинКвест",
    ticker: "ФНКВСТ",
    quantity: 5,
    avgPrice: 13,
    currentPrice: 15.2,
    value: 491209,
    profit: 2399,
    profitPercent: 3.12,
    iconBg: "from-rose-500 to-amber-500"
  },
  {
    id: 2,
    name: "Алабуга",
    ticker: "АЛБГ",
    quantity: 10,
    avgPrice: 100,
    currentPrice: 85,
    value: 8500,
    profit: -1500,
    profitPercent: -15,
    iconBg: "from-blue-500 to-cyan-500"
  },
  {
    id: 3,
    name: "Перакня Ромы",
    ticker: "ПКРНЯРМЫ",
    quantity: 0.5,
    avgPrice: 42000,
    currentPrice: 45000,
    value: 22500,
    profit: 1500,
    profitPercent: 7.14,
    iconBg: "from-orange-500 to-yellow-500"
  }
];

const transactions = [
  {
    id: 1,
    type: "buy",
    asset: "ФинКвест",
    amount: -6500,
    date: "14 янв, 14:30",
    status: "completed"
  },
  {
    id: 2,
    type: "sell",
    asset: "Пекарня Ромы",
    amount: 2500,
    date: "13 янв, 09:15",
    status: "completed"
  },
  {
    id: 4,
    type: "buy",
    asset: "Алабуга",
    amount: -4200,
    date: "11 янв, 11:20",
    status: "completed"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 pt-4 pb-6 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-500 capitalize">{currentDate}</p>
            <h1 className="text-xl font-semibold text-gray-900">
              Добрый день, {userName}!
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        
        <Card className="bg-gradient-to-t from-indigo-600 to-purple-600 border-0 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12 blur-xl"></div>
          <CardContent className="p-5 relative">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white/80 text-sm font-medium flex items-center gap-1">
                <Wallet className="w-4 h-4" />
                Общий баланс
              </span>
              <Badge className="bg-white/20 text-white text-xs backdrop-blur-sm">
                {balanceData.period}
              </Badge>
            </div>
            <div className="flex items-end gap-3 mb-3">
              <h2 className="text-4xl font-bold tracking-tight">
                {balanceData.total.toLocaleString("ru-RU")}$
              </h2>
              <div className={`flex items-center gap-1 mb-1 ${balanceData.change >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                {balanceData.change >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {balanceData.change >= 0 ? '+' : ''}{balanceData.change.toLocaleString("ru-RU")}$ 
                  ({balanceData.changePercent}%)
                </span>
              </div>
            </div>
            
          </CardContent>
        </Card>
      </div>

      <div className="p-4 flex flex-col gap-4">
        <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 cursor-pointer">Инвестировать</Button>
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Мои активы</CardTitle>
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                Все <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <CardDescription>Распределение ваших инвестиций</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {assets.map((asset) => (
              <div 
                key={asset.id}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100"
              >
                <div className={`w-12 h-12 bg-gradient-to-t ${asset.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-bold text-sm">
                    {asset.ticker.slice(0, 2)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-900">{asset.name}</h4>
                    <span className="font-semibold text-gray-900">
                      {asset.value.toLocaleString("ru-RU")}$
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                      {asset.quantity} шт • {asset.avgPrice}$
                    </p>
                    <div className={`flex items-center gap-1 text-sm font-medium ${
                      asset.profit >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {asset.profit >= 0 ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span>
                        {asset.profit >= 0 ? '+' : ''}{asset.profit.toLocaleString("ru-RU")}$ 
                        ({asset.profitPercent}%)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <History className="w-5 h-5 text-gray-500" />
                История операций
              </CardTitle>
              <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                Все <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <CardDescription>Последние транзакции</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {transactions.map((tx) => (
              <div 
                key={tx.id}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  tx.type === 'buy' ? 'bg-red-100' :
                  tx.type === 'sell' ? 'bg-green-100' :
                  'bg-blue-100'
                }`}>
                  {tx.type === 'buy' ? (
                    <ArrowDownLeft className="w-5 h-5 text-red-600" />
                  ) : tx.type === 'sell' ? (
                    <ArrowUpRight className="w-5 h-5 text-green-600" />
                  ) : (
                    <Plus className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900 text-sm">
                      {tx.type === 'buy' ? 'Покупка' : 
                       tx.type === 'sell' ? 'Продажа' : 'Пополнение'} {tx.asset}
                    </h4>
                    <span className={`font-semibold text-sm ${
                      tx.amount >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {tx.amount >= 0 ? '+' : ''}{tx.amount.toLocaleString("ru-RU")}$
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">{tx.date}</p>
                    <Badge 
                      variant="secondary" 
                      className="text-xs bg-gray-100 text-gray-600"
                    >
                      {tx.status === 'completed' ? 'Выполнено' : 'В обработке'}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm bg-gradient-to-r from-gray-900 to-gray-800 text-white">
          <CardContent className="p-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-white/60 text-sm mb-1">Прибыль за месяц</p>
                <p className="text-2xl font-bold text-green-400">+3,250$</p>
                <p className="text-xs text-green-300 mt-1">+12.5% к прошлому месяцу</p>
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Лучший актив</p>
                <p className="text-2xl font-bold">ФНКВСТ</p>
                <p className="text-xs text-white/60 mt-1">+3.12% за сегодня</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
