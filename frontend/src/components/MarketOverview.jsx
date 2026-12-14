
import {
  TrendingUp,
  TrendingDown,
  Coins,
  BarChart3
} from "lucide-react";

import { formatMoney, formatCompact } from "../utils/format";

export default function MarketOverview() {
  const cards = [
    {
      title: "Demo Market Cap",
      value: "$2.45T",
      note: "Illustrative figure",
      icon: Coins
    },
    {
      title: "24h Market Volume",
      value: "$84.2B",
      note: "Illustrative figure",
      icon: BarChart3
    },
    {
      title: "Demo Market Movement",
      value: "+2.45%",
      note: "Simulated movement",
      icon: TrendingUp,
      positive: true
    },
    {
      title: "Tracked Assets",
      value: "6",
      note: "Sample assets",
      icon: TrendingDown
    }
  ];

  return (
    <section className="overview-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article className="overview-card" key={card.title}>
            <div className="overview-card-top">
              <span>{card.title}</span>
              <Icon size={21} />
            </div>

            <h3>{card.value}</h3>
            <p>{card.note}</p>
          </article>
        );
      })}
    </section>
  );
}
