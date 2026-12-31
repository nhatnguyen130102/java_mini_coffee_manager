export type GlobalError = {
    status: number;
    title: string;
    message: string;
    redirectTo: string;
};

type ErrorListener = (error: GlobalError | null) => void;

let currentError: GlobalError | null = null;

const listeners = new Set<ErrorListener>();

export const apiErrorManager = {
    subscribe(listener: ErrorListener) {
        listeners.add(listener);

        listener(currentError);

        return () => {
            listeners.delete(listener);
        };
    },

    show(error: GlobalError) {
        // Không mở nhiều popup cùng lúc
        if (currentError) return;

        currentError = error;

        listeners.forEach((listener) => listener(currentError));
    },

    getCurrentError() {
        return currentError;
    },

    clear() {
        currentError = null;

        listeners.forEach((listener) => listener(null));
    },
};