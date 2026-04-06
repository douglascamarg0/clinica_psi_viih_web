import Swal from 'sweetalert2';
import { theme } from '../styles/theme';

export const showAlert = {
    success: (title: string, text?: string) => {
        return Swal.fire({
            icon: 'success',
            title,
            text,
            confirmButtonColor: theme.colors.primary,
        });
    },
    error: (title: string, text?: string) => {
        return Swal.fire({
            icon: 'error',
            title,
            text,
            confirmButtonColor: theme.colors.primary,
        });
    },
    warning: (title: string, text?: string) => {
        return Swal.fire({
            icon: 'warning',
            title,
            text,
            confirmButtonColor: theme.colors.primary,
        });
    },
    info: (title: string, text?: string) => {
        return Swal.fire({
            icon: 'info',
            title,
            text,
            confirmButtonColor: theme.colors.primary,
        });
    },
    toast: (title: string, icon: 'success' | 'error' | 'warning' | 'info' = 'success') => {
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer);
                toast.addEventListener('mouseleave', Swal.resumeTimer);
            }
        });

        return Toast.fire({
            icon,
            title
        });
    },
    confirm: async (title: string, text: string, confirmButtonText = 'Sim, continuar'): Promise<boolean> => {
        const result = await Swal.fire({
            title,
            text,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: theme.colors.primary,
            cancelButtonColor: '#d33',
            confirmButtonText,
            cancelButtonText: 'Cancelar'
        });
        return result.isConfirmed;
    }
};
