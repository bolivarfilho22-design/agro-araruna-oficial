import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { ServiceRequest } from '../types';

export const useServiceRequests = () => {
    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            setError(null);

            const { data, error: fetchError } = await supabase
                .from('service_requests')
                .select('*')
                .order('request_date', { ascending: false });

            if (fetchError) throw fetchError;

            // Transform database format to app format
            const transformedRequests: ServiceRequest[] = (data || []).map(request => ({
                id: request.id,
                farmerId: request.farmer_id || '',
                farmerName: request.farmer_name,
                cpf: request.cpf,
                address: request.address,
                reference: request.reference,
                serviceType: request.service_type,
                status: request.status as ServiceRequest['status'],
                requestDate: request.request_date,
                sentDate: request.sent_date,
                completionDate: request.completion_date,
                observations: request.observations || '',
                machineOperator: request.machine_operator || '',
                machineOwnership: request.machine_ownership as ServiceRequest['machineOwnership'],
            }));

            setRequests(transformedRequests);
        } catch (err) {
            console.error('Error fetching service requests:', err);
            setError(err instanceof Error ? err.message : 'Failed to fetch service requests');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const addRequest = async (request: ServiceRequest) => {
        try {
            setError(null);

            const { error: insertError } = await supabase
                .from('service_requests')
                .insert({
                    id: request.id,
                    farmer_id: request.farmerId || null,
                    farmer_name: request.farmerName,
                    cpf: request.cpf,
                    address: request.address,
                    reference: request.reference,
                    service_type: request.serviceType,
                    status: request.status,
                    request_date: request.requestDate,
                    sent_date: request.sentDate,
                    completion_date: request.completionDate,
                    observations: request.observations,
                    machine_operator: request.machineOperator,
                    machine_ownership: request.machineOwnership,
                });

            if (insertError) throw insertError;

            await fetchRequests();
        } catch (err) {
            console.error('Error adding service request:', err);
            setError(err instanceof Error ? err.message : 'Failed to add service request');
            throw err;
        }
    };

    const updateRequest = async (request: ServiceRequest) => {
        try {
            setError(null);

            const { error: updateError } = await supabase
                .from('service_requests')
                .update({
                    farmer_id: request.farmerId || null,
                    farmer_name: request.farmerName,
                    cpf: request.cpf,
                    address: request.address,
                    reference: request.reference,
                    service_type: request.serviceType,
                    status: request.status,
                    request_date: request.requestDate,
                    sent_date: request.sentDate,
                    completion_date: request.completionDate,
                    observations: request.observations,
                    machine_operator: request.machineOperator,
                    machine_ownership: request.machineOwnership,
                })
                .eq('id', request.id);

            if (updateError) throw updateError;

            await fetchRequests();
        } catch (err) {
            console.error('Error updating service request:', err);
            setError(err instanceof Error ? err.message : 'Failed to update service request');
            throw err;
        }
    };

    const deleteRequest = async (id: string) => {
        try {
            setError(null);

            const { error: deleteError } = await supabase
                .from('service_requests')
                .delete()
                .eq('id', id);

            if (deleteError) throw deleteError;

            await fetchRequests();
        } catch (err) {
            console.error('Error deleting service request:', err);
            setError(err instanceof Error ? err.message : 'Failed to delete service request');
            throw err;
        }
    };

    const updateStatus = async (id: string, newStatus: ServiceRequest['status'], date?: string) => {
        try {
            setError(null);

            const updateData: any = {
                status: newStatus,
            };

            // Update sentDate when status changes to 'Concluido'
            if (newStatus === 'Concluido' && date) {
                updateData.sent_date = date;
            }

            const { error: updateError } = await supabase
                .from('service_requests')
                .update(updateData)
                .eq('id', id);

            if (updateError) throw updateError;

            await fetchRequests();
        } catch (err) {
            console.error('Error updating status:', err);
            setError(err instanceof Error ? err.message : 'Failed to update status');
            throw err;
        }
    };

    return {
        requests,
        loading,
        error,
        addRequest,
        updateRequest,
        deleteRequest,
        updateStatus,
        refreshRequests: fetchRequests,
    };
};
