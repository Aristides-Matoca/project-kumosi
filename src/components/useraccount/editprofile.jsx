import './useraccount.css'
import { useState, useRef } from 'react';
import { Form, Row, Col, FormGroup, Label, Input } from 'reactstrap'

export default function EditProfile({ handleShow, user }) {

    return (
        <div className='div0-perfil'>
            <aside className='aside1-perfil'>
                <h6>Editar conta</h6>
            </aside>

            <aside className='aside2-perfil'>
                <Form>
                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="exampleName">Nome</Label>
                                <Input id="exampleName" name="name" type="text" value={user !== null ? user.name : ''} />
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label for="exampleApelido">Apelido</Label>
                                <Input id="exampleApelido" name="apelido" type="text" value={user !== null ? user.apelido : ''} />
                            </FormGroup>
                        </Col>
                    </Row>

                    <FormGroup>
                        <Label for="exampleCargo">Cargo</Label>
                        <Input id="exampleCargo" name="cargo" type='text' value={user !== null ? user.cargo : ''} />
                    </FormGroup>

                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="exampleEmail">Email</Label>
                                <Input id="exampleEmail" name="email" type="email" value={user !== null ? user.email : ''} />
                            </FormGroup>
                        </Col>

                        <Col md={6}>
                            <FormGroup>
                                <Label for="examplePhone">Telefone</Label>
                                <Input id="examplePhone" name="phone" type="number" value={user !== null ? user.phone : ''} />
                            </FormGroup>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="exampleAddress">Endereço</Label>
                                <Input id="exampleAddress" name="address" value={user !== null ? user.address : ''} />
                            </FormGroup>
                        </Col>

                        <Col md={3}>
                            <FormGroup>
                                <Label for="exampleCity">Cidade</Label>
                                <Input id="exampleCity" name="city" value={user !== null ? user.city : ''} />
                            </FormGroup>
                        </Col>

                        <Col md={3}>
                            <FormGroup>
                                <Label for="exampleCountry">País</Label>
                                <Input id="exampleCountry" name="country" value={user !== null ? user.country : ''} />
                            </FormGroup>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={9}>
                            <FormGroup>
                                <Label for="exampleDate">Data de Nasciemnto</Label>
                                <Input id="exampleDate" name="date" type="date" value={user !== null ? user.date : ''} />
                            </FormGroup>
                        </Col>

                        <Col md={3}>
                            <FormGroup>
                                <Label for="exampleGender">Gênero</Label>
                                <Input id="exampleGender" name="gender" type="select" value={user !== null ? user.gender : ''}>
                                    <option value='' hidden>Escolha o gênero</option>
                                    <option value='male'>Masculino</option>
                                    <option value='female'>Feminino</option>
                                </Input>
                            </FormGroup>
                        </Col>
                    </Row>
                </Form>

                <section>
                    <div>
                        <p>Todas as informações do utilizador serão adicionadas e atualizadas aqui...</p>

                        <span onClick={() => handleShow('MinhaConta')}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 30 30" fill="none">
                                <path d="M16.7625 15L22.1375 9.63749C22.3729 9.40211 22.5052 9.08286 22.5052 8.74999C22.5052 8.41711 22.3729 8.09787 22.1375 7.86249C21.9022 7.62711 21.5829 7.49487 21.25 7.49487C20.9172 7.49487 20.5979 7.62711 20.3625 7.86249L15 13.2375L9.63755 7.86249C9.40217 7.62711 9.08292 7.49487 8.75005 7.49487C8.41717 7.49487 8.09793 7.62711 7.86255 7.86249C7.62717 8.09787 7.49493 8.41711 7.49493 8.74999C7.49493 9.08286 7.62717 9.40211 7.86255 9.63749L13.2375 15L7.86255 20.3625C7.74539 20.4787 7.65239 20.6169 7.58893 20.7693C7.52547 20.9216 7.4928 21.085 7.4928 21.25C7.4928 21.415 7.52547 21.5784 7.58893 21.7307C7.65239 21.883 7.74539 22.0213 7.86255 22.1375C7.97875 22.2546 8.117 22.3476 8.26932 22.4111C8.42165 22.4746 8.58503 22.5072 8.75005 22.5072C8.91506 22.5072 9.07844 22.4746 9.23077 22.4111C9.38309 22.3476 9.52134 22.2546 9.63755 22.1375L15 16.7625L20.3625 22.1375C20.4788 22.2546 20.617 22.3476 20.7693 22.4111C20.9216 22.4746 21.085 22.5072 21.25 22.5072C21.4151 22.5072 21.5784 22.4746 21.7308 22.4111C21.8831 22.3476 22.0213 22.2546 22.1375 22.1375C22.2547 22.0213 22.3477 21.883 22.4112 21.7307C22.4746 21.5784 22.5073 21.415 22.5073 21.25C22.5073 21.085 22.4746 20.9216 22.4112 20.7693C22.3477 20.6169 22.2547 20.4787 22.1375 20.3625L16.7625 15Z" fill="#484848" />
                            </svg>

                            <p>Cancelar</p>
                        </span>

                        <button>Salvar</button>
                    </div>
                </section>
            </aside>
        </div>
    )
}