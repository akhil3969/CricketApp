import { useEffect, useState } from 'react';
import { CRICAPI_BASE_URL, CRICAPI_KEY } from '../config';

/**
 * Calls a CricAPI endpoint and returns its `data` field.
 * Throws an Error with a readable message when the key is missing,
 * the request fails, or CricAPI answers with status "failure".
 */
export async function fetchCricApi(endpoint, params = {}) {
    if (!CRICAPI_KEY) {
        throw new Error('CricAPI key is missing. Add REACT_APP_CRICAPI_KEY to your .env file.');
    }

    const query = new URLSearchParams({ apikey: CRICAPI_KEY, ...params });
    const response = await fetch(`${CRICAPI_BASE_URL}/${endpoint}?${query}`);
    if (!response.ok) {
        throw new Error(`Request failed (${response.status}).`);
    }

    const json = await response.json();
    if (json.status !== 'success') {
        throw new Error(json.reason || 'Could not load data from CricAPI.');
    }
    return json.data ?? [];
}

/**
 * React hook around fetchCricApi: returns { data, loading, error }.
 * Responses that arrive after the params changed are ignored, so a slow
 * search request can never overwrite the result of a newer one.
 */
export function useCricApi(endpoint, params = {}) {
    const paramsKey = JSON.stringify(params);
    const [state, setState] = useState({ data: null, loading: true, error: '' });

    useEffect(() => {
        let ignore = false;
        setState((prev) => ({ ...prev, loading: true, error: '' }));

        fetchCricApi(endpoint, JSON.parse(paramsKey))
            .then((data) => {
                if (!ignore) setState({ data, loading: false, error: '' });
            })
            .catch((err) => {
                if (!ignore) setState({ data: null, loading: false, error: err.message });
            });

        return () => {
            ignore = true;
        };
    }, [endpoint, paramsKey]);

    return state;
}
