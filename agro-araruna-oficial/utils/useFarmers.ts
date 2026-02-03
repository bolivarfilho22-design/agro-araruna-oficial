import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { Farmer } from '../types';

export const useFarmers = () => {
    const [farmers, setFarmers] = useState<Farmer[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchFarmers = async () => {
        try {
            setLoading(true);
            setError(null);

            const { data, error: fetchError } = await supabase
                .from('farmers')
                .select('*')
                .order('registration_date', { ascending: false });

            if (fetchError) throw fetchError;

            // Transform database format to app format
            const transformedFarmers: Farmer[] = (data || []).map(farmer => ({
                id: farmer.id,
                name: farmer.name,
                cpf: farmer.cpf,
                phone: farmer.phone,
                address: farmer.address,
                reference: farmer.reference,
                registrationDate: farmer.registration_date,
            }));

            setFarmers(transformedFarmers);
        } catch (err) {
            console.error('Error fetching farmers:', err);
            setError(err instanceof Error ? err.message : 'Failed to fetch farmers');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFarmers();
    }, []);

    const addFarmer = async (farmer: Farmer) => {
        try {
            setError(null);

            const { error: insertError } = await supabase
                .from('farmers')
                .insert({
                    id: farmer.id,
                    name: farmer.name,
                    cpf: farmer.cpf,
                    phone: farmer.phone,
                    address: farmer.address,
                    reference: farmer.reference,
                    registration_date: farmer.registrationDate,
                });

            if (insertError) throw insertError;

            await fetchFarmers();
        } catch (err) {
            console.error('Error adding farmer:', err);
            setError(err instanceof Error ? err.message : 'Failed to add farmer');
            throw err;
        }
    };

    const updateFarmer = async (farmer: Farmer) => {
        try {
            setError(null);

            const { error: updateError } = await supabase
                .from('farmers')
                .update({
                    name: farmer.name,
                    cpf: farmer.cpf,
                    phone: farmer.phone,
                    address: farmer.address,
                    reference: farmer.reference,
                    registration_date: farmer.registrationDate,
                })
                .eq('id', farmer.id);

            if (updateError) throw updateError;

            await fetchFarmers();
        } catch (err) {
            console.error('Error updating farmer:', err);
            setError(err instanceof Error ? err.message : 'Failed to update farmer');
            throw err;
        }
    };

    const deleteFarmer = async (id: string) => {
        try {
            setError(null);

            const { error: deleteError } = await supabase
                .from('farmers')
                .delete()
                .eq('id', id);

            if (deleteError) throw deleteError;

            await fetchFarmers();
        } catch (err) {
            console.error('Error deleting farmer:', err);
            setError(err instanceof Error ? err.message : 'Failed to delete farmer');
            throw err;
        }
    };

    return {
        farmers,
        loading,
        error,
        addFarmer,
        updateFarmer,
        deleteFarmer,
        refreshFarmers: fetchFarmers,
    };
};
