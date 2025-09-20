import type {JSX, ReactNode} from "react";
import {FocusTrap} from "focus-trap-react";

export interface BaseModalProps {
    modalClass: string;
    children: ReactNode;
}

function Modal({modalClass, children}: BaseModalProps): JSX.Element  {
    return (
        <FocusTrap focusTrapOptions={{
            escapeDeactivates: false,
            initialFocus: false,
            fallbackFocus: '[role="dialog"]',
            allowOutsideClick: true
        }}>
            <div
                tabIndex={-1}
                role="dialog"
                aria-modal
                className={modalClass}
            >
                {children}
            </div>
        </FocusTrap>
    );
}

export default Modal;
