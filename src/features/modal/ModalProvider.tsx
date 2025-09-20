import React, {type JSX, useCallback, useEffect, useMemo, useState} from 'react';
import {createPortal} from 'react-dom';
import ModalContext from './ModalContext';
import type {ModalFactory, ModalInstance, ModalOptions, ModalProviderConfig, ModalProviderProps} from './type';
import Modal from './Modal';

const ESC_KEY = 'Escape';

const defaultConfig: ModalProviderConfig = {
    appId: 'root',
    modalContainerId: 'modalContainer',
    bodyOpenClass: 'modal-open',
    modalContainerClass: 'modals',
    modalClass: 'modal',
};

let bodyOverflow: string = '';
let bodyMarginRight: string = '';

function ModalProvider({children, config = {}}: ModalProviderProps): JSX.Element {
    const userConfig: ModalProviderConfig = {...defaultConfig, ...config};
    const [modal, setModal] = useState<ModalInstance  | null>(null);

    const modalSetup = useCallback(() => {
        document.getElementById(userConfig.appId)?.setAttribute('aria-hidden', 'true');
        bodyMarginRight = document.body.style.marginRight;
        bodyOverflow = document.body.style.overflow;
        document.body.style.marginRight = `${window.innerWidth - document.documentElement.clientWidth}px`;
        document.body.style.overflow = 'hidden';
        document.body.classList.add(userConfig.bodyOpenClass);
    }, [userConfig.appId, userConfig.bodyOpenClass]);

    const modalTakeDown = useCallback(() => {
        document.getElementById(userConfig.appId)?.removeAttribute('aria-hidden');
        document.body.style.marginRight = bodyMarginRight;
        document.body.style.overflow = bodyOverflow;
        document.body.classList.remove(userConfig.bodyOpenClass);
        bodyMarginRight = '';
        bodyOverflow = '';
    }, [userConfig.appId, userConfig.bodyOpenClass]);

    const closeModal = useCallback(
        () => {
            setModal(null);
        },
        [modalTakeDown]
    );

    const openModal = useCallback(
        <R,>(modalFactory: ModalFactory<R>, modalOptions: ModalOptions<R> = {}): Promise<R | false> => {
            return new Promise((resolve) => {
                const ModalNode = modalFactory((result: R) => {
                    closeModal();
                    resolve(result);
                });
                setModal(
                    {
                        ModalNode,
                        forceClose() {
                            resolve(false);
                        },
                        onEsc() {
                            closeModal();
                        },
                    },
                );
            });
        },
        [closeModal, modalSetup]
    );

    useEffect(() => {
        function handleKey(event: KeyboardEvent) {
            if (event.key === ESC_KEY) {
                modal?.onEsc();
            }
        }

        document.addEventListener('keydown', handleKey);

        return () => {
            document.removeEventListener('keydown', handleKey);
        };
    }, [modal]);

    const contextValue = useMemo(
        () => ({
            openModal,
            closeModal,
        }),
        [openModal, closeModal]
    );

    return (
        <ModalContext.Provider value={contextValue}>
            {children}
            {createPortal(
                <div
                    id={userConfig.modalContainerId}
                    className={userConfig.modalContainerClass}
                >
                    <Modal modalClass={userConfig.modalClass}>
                        {modal?.ModalNode}
                    </Modal>
                </div>,
                document.body
            )}
        </ModalContext.Provider>
    );
}

export default ModalProvider;
