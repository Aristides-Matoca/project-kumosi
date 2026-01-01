import React from 'react';

const ModalImage = ({ children, isOpen, onClickClose }) => {
    if (!isOpen) {
        return null;
    }

    return (
        <div style={styles.modalOverlay}>
            <div style={styles.modal}>
                <button style={styles.closeButton} onClick={onClickClose}>X</button>
                {children}
            </div>
        </div>
    );
};

const styles = {
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    },

    modal: {
        width: '60%',
        height: '76%',
        padding: '20px',
        borderRadius: '5px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255, 255, 255, 0.4)',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden', // Adiciona scroll se o conteúdo for muito grande
        zIndex: 1000,
    },

    closeButton: {
        position: 'absolute',
        top: '10px',
        right: '10px',
        background: 'none',
        border: 'none',
        fontSize: '16px',
        cursor: 'pointer',
    },
};

export default ModalImage;
