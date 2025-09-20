import React from 'react';
import type {ModalFactory, ModalOptions} from './type';

const ModalContext = React.createContext({
    openModal<R>(modalFactory: ModalFactory<R>, modalOptions: ModalOptions<R> = {}): Promise<R | false> {
        throw new Error('Provider required');
    },
    closeModal(): void {
        throw new Error('Provider required');
    },
});

export default ModalContext;