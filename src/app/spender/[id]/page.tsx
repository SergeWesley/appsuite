"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppLayout } from "@/components/AppLayout";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { Wallet, ArrowLeft, Trash2, Pencil, Power, CreditCard, ExternalLink } from "lucide-react";
import { useSubscriptions } from "@/hooks/spender/useSubscriptions";
import { CreateSubscriptionModal } from "@/components/spender/CreateSubscriptionModal";
import { ConfirmationModal } from "@/components/ConfirmationModal";
import { SubscriptionFormData, getCategoryColor } from "@/types/spender";

export default function SpenderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const { subscriptions, loading, updateSubscription, toggleSubscriptionActive, deleteSubscription } = useSubscriptions();
  const [showEditModal, setShowEditModal] = useState(false);
  const [subToDelete, setSubToDelete] = useState<string | null>(null);

  const subscription = subscriptions.find((s) => s.id === id);

  const handleEdit = async (data: SubscriptionFormData) => {
    const success = await updateSubscription(id, data);
    if (success) setShowEditModal(false);
  };

  const confirmDelete = async () => {
    if (subToDelete) {
      const success = await deleteSubscription(subToDelete);
      if (success) {
        setSubToDelete(null);
        router.push("/spender");
      }
    }
  };

  if (loading) {
    return <LoadingOverlay isLoading={true} message="" fullPage color="red" icon={Wallet} animateType="pulse" />;
  }

  if (!subscription) {
    return (
      <AppLayout title="Spender" icon={Wallet} iconColor="text-red-500" currentModule="spender" padding="px-4 sm:px-6 lg:px-8 py-8" onBack={() => router.push("/spender")}>
        <p className="text-gray-500">Abonnement introuvable.</p>
        <button onClick={() => router.push("/spender")} className="mt-4 text-red-500">Retour</button>
      </AppLayout>
    );
  }

  const iconColor = getCategoryColor(subscription.category);

  return (
    <AppLayout title="Spender" icon={Wallet} iconColor="text-red-500" currentModule="spender" padding="px-4 sm:px-6 lg:px-8 py-8" onBack={() => router.push("/spender")}>
      {/* back button is in header */}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl" style={{ backgroundColor: `${iconColor}1A` }}>
            <CreditCard size={24} style={{ color: iconColor }} />
          </div>
          <div>
            <h2 className="text-lg font-medium text-gray-800">{subscription.name}</h2>
            <p className="text-xs" style={{ color: iconColor }}>
              {subscription.category}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500">Prix mensuel</p>
            <p className="text-sm text-gray-700">{subscription.amount.toFixed(2)} €</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Jour de prélèvement</p>
            <p className="font-bold text-gray-900">Le {subscription.billing_date} du mois</p>
          </div>
        </div>

        {subscription.app_link && (
          <button
            onClick={() => window.open(subscription.app_link, "_blank", "noopener,noreferrer")}
            className="flex items-center gap-2 text-red-500 hover:text-red-600 text-sm"
          >
            <ExternalLink size={16} /> Ouvrir l'application
          </button>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            onClick={() => toggleSubscriptionActive(subscription.id, !(subscription.active !== false))}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 font-medium flex items-center justify-center gap-2"
          >
            <Power size={18} />
            {subscription.active !== false ? "Désactiver" : "Activer"}
          </button>
          <button
            onClick={() => setShowEditModal(true)}
            className="flex-1 px-4 py-3 rounded-xl bg-blue-500 text-white hover:bg-blue-600 font-medium flex items-center justify-center gap-2"
          >
            <Pencil size={18} /> Modifier
          </button>
          <button
            onClick={() => setSubToDelete(subscription.id)}
            className="flex-1 px-4 py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 font-medium flex items-center justify-center gap-2"
          >
            <Trash2 size={18} /> Supprimer
          </button>
        </div>
      </div>

      <CreateSubscriptionModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleEdit}
        subscription={subscription}
      />

      <ConfirmationModal
        isOpen={subToDelete !== null}
        onClose={() => setSubToDelete(null)}
        onConfirm={confirmDelete}
        title="Supprimer l'abonnement"
        message="Êtes-vous sûr de vouloir supprimer cet abonnement ? Toutes les données associées seront perdues."
        confirmLabel="Supprimer"
        confirmColor="bg-red-600 hover:bg-red-700"
      />
    </AppLayout>
  );
}