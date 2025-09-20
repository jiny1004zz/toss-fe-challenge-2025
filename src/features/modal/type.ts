import type {ReactNode} from "react";

export interface ModalProviderProps {
    children: ReactNode;
    config?: Partial<ModalProviderConfig>;
}

export interface ModalProviderConfig {
    appId: string;
    modalContainerId: string;
    bodyOpenClass: string;
    modalContainerClass: string;
    modalClass: string;
}

export interface ModalFactory<R> {
    (close: (result: R) => void): ReactNode;
}

export interface ModalOptions<R> {
    onEsc?: () => R;
}

export interface ModalInstance {
    ModalNode: ReactNode;

    forceClose(): void;
    onEsc(): void;
}
