"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Subscription, getCategoryColor } from "@/types/spender";
import {
  CreditCard,
  Smartphone,
  Layers,
  Dumbbell,
  Car,
  Utensils,
  BookOpen,
  Shield,
  Home,
  Play,
  ExternalLink,
} from "lucide-react";

interface SubscriptionCardProps {
  subscription: Subscription;
  index: number;
}

export function SubscriptionCard({ subscription, index }: SubscriptionCardProps) {
  const router = useRouter();

  const categoryColor = getCategoryColor(subscription.category);

  const CATEGORY_ICONS: Record<string, React.ElementType> = {
    Divertissement: Play,
    Utilisateurs: CreditCard,
    Utilitaires: Smartphone,
    Logiciels: Layers,
    "Santé/Sport": Dumbbell,
    Transport: Car,
    Voiture: Car,
    Alimentation: Utensils,
    Éducation: BookOpen,
    Assurance: Shield,
    Logement: Home,
    Autre: CreditCard,
  };

  const CategoryIcon = CATEGORY_ICONS[subscription.category] || CreditCard;

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '16, 185, 129';
  };

  const bgColor = `rgba(${hexToRgb(categoryColor)}, 0.1)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      onClick={() => router.push(`/spender/${subscription.id}`)}
      className={`w-full text-left rounded-xl shadow-sm border p-4 transition-all cursor-pointer ${subscription.active === false ? "bg-gray-100 border-gray-200 opacity-40 grayscale" : "bg-white border-gray-100 hover:shadow-md hover:border-gray-200"}`}
    >
      <div className="flex items-center gap-4">
        <div
          className="p-3 rounded-xl flex-shrink-0"
          style={{ backgroundColor: bgColor }}
        >
          <CategoryIcon size={24} style={{ color: categoryColor }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-medium text-gray-800 truncate pr-2">
              {subscription.name}
            </h3>
            <div className="text-right flex-shrink-0">
              <p className="text-sm text-gray-700 whitespace-nowrap">{subscription.amount.toFixed(2)} € <span className="text-xs text-gray-500 font-normal">/ mois</span></p>
            </div>
          </div>
          <div className="flex justify-between items-center mt-2">
            <span className="inline-block px-2 py-1 text-xs rounded border flex-shrink-0" style={{ color: categoryColor, borderColor: `${categoryColor}66`, backgroundColor: `${categoryColor}1A` }}>
              {subscription.category}
            </span>
            <p className="text-sm text-gray-500">
              Le {subscription.billing_date} du mois
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 ml-1 sm:ml-2">
          {subscription.app_link && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.open(subscription.app_link, "_blank", "noopener,noreferrer");
              }}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg active:bg-red-50 sm:hover:bg-red-50"
              aria-label="Ouvrir l'application"
              title="Ouvrir l'application"
            >
              <ExternalLink size={20} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
