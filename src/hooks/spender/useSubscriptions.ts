import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useAuthContext } from "@/components/AuthProvider";
import { Subscription, SubscriptionFormData } from "@/types/spender";

export function useSubscriptions() {
  const { user } = useAuthContext();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSubscriptions = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data, error: err } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", user.id)
        .order("billing_date", { ascending: true });

      if (err) throw err;
      const mapped = (data || []).map((sub: any) => ({
        ...sub,
        app_link: sub.app_link || undefined,
        color: sub.color || undefined,
        active: sub.active !== false,
      }));
      setSubscriptions(mapped);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchSubscriptions();
  }, [fetchSubscriptions]);

  const addSubscription = async (data: SubscriptionFormData) => {
    if (!user) return null;

    try {
      // Nettoyage de l'objet pour Supabase (on évite les valeurs undefined explicites)
      const payload: any = {
        name: data.name,
        amount: data.amount,
        billing_date: data.billing_date,
        category: data.category,
        user_id: user.id,
      };
      
      if (data.app_link) payload.app_link = data.app_link;
      if (data.color) payload.color = data.color;

      const { data: newSubscription, error: err } = await supabase
        .from("subscriptions")
        .insert([payload])
        .select()
        .single();

      if (err) throw err;
      const mappedNewSub = {
        ...newSubscription,
        app_link: newSubscription.app_link || undefined,
        color: newSubscription.color || undefined,
      };

      setSubscriptions((prev) =>
        [...prev, mappedNewSub as any].sort((a, b) => a.billing_date - b.billing_date)
      );
      return mappedNewSub as any;
    } catch (err: any) {
      console.error("Erreur Supabase :", err);
      alert(`Erreur d'ajout : ${err.message}`);
      setError(err.message);
      return null;
    }
  };

  const updateSubscription = async (id: string, data: SubscriptionFormData) => {
    if (!user) return null;

    try {
      const payload: any = {
        name: data.name,
        amount: data.amount,
        billing_date: data.billing_date,
        category: data.category,
      };

      if (data.app_link) payload.app_link = data.app_link;
      else payload.app_link = null;
      if (data.color) payload.color = data.color;

      const { data: updated, error: err } = await supabase
        .from("subscriptions")
        .update(payload)
        .eq("id", id)
        .select()
        .single();

      if (err) throw err;
      const mappedUpdated = {
        ...updated,
        app_link: updated.app_link || undefined,
        color: updated.color || undefined,
      };

      setSubscriptions((prev) =>
        prev
          .map((sub) => (sub.id === id ? (mappedUpdated as any) : sub))
          .sort((a, b) => a.billing_date - b.billing_date)
      );
      return mappedUpdated as any;
    } catch (err: any) {
      console.error("Erreur Supabase :", err);
      alert(`Erreur de modification : ${err.message}`);
      setError(err.message);
      return null;
    }
  };

  const toggleSubscriptionActive = async (id: string, active: boolean) => {
    try {
      const { error: err } = await supabase
        .from("subscriptions")
        .update({ active })
        .eq("id", id);

      if (err) throw err;
      setSubscriptions((prev) =>
        prev.map((sub) => (sub.id === id ? { ...sub, active } : sub))
      );
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  };

  const deleteSubscription = async (id: string) => {
    try {
      const { error: err } = await supabase
        .from("subscriptions")
        .delete()
        .eq("id", id);

      if (err) throw err;
      setSubscriptions((prev) => prev.filter((sub) => sub.id !== id));
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  };

  return {
    subscriptions,
    loading,
    error,
    addSubscription,
    updateSubscription,
    toggleSubscriptionActive,
    deleteSubscription,
    refresh: fetchSubscriptions,
  };
}
