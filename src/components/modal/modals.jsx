import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom"
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

function Modals({openModal, goToModal, textModel}) {
    const [modal, setModal] = useState(false);

    useEffect(() => {
        if (openModal){
            toggle()
            goToModal()
        }
    }, [openModal])

    const toggle = () => setModal(!modal);

    return (
        <div>
            <Modal isOpen={modal} toggle={toggle} >
                <ModalHeader toggle={toggle}>Acesso negado</ModalHeader>
                <ModalBody>
                    {textModel}
                </ModalBody>
                <ModalFooter>
                    <Link to={"/get-start"}>
                        <Button onClick={toggle} style={{ background: '#4D7E3D' }}>
                            Iniciar Sessão
                        </Button>{' '}
                    </Link>

                    <Button color="danger" onClick={toggle}>
                        Cancelar
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    );
}

export default Modals;