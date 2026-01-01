import React, { useState, useEffect } from 'react';
import { useAuth } from '../../components/global-manag/authcontext';
import Modals from '../modal/modals';
import Image2 from '../../img/reservas/Image2.png'
import User from '../../img/other/user-icon1.png'

// Simulação de dados
const comentariosIniciais = [
    { id: 1, img: Image2, autor: "Aristides Matoca", data: "12/12/2023", texto: "Lugar muito maravilhoso para trabalhar" },
    { id: 2, img: Image2, autor: "Edmar Miango", data: "12/01/2024", texto: "Bom lugar para fazer networking" },
    { id: 3, img: Image2, autor: "Madalena Makiese", data: "01/12/2023", texto: "Não gostei do espaço, certos serviços não funcionam como deviam ser. Precisam melhorar bastante" },
    { id: 4, img: Image2, autor: "Vanderleya  Gomes", data: "25/01/2024", texto: "Achei um lugar comum como os outros" },
    { id: 5, img: Image2, autor: "Josemar Diferencial", data: "30/11/2023", texto: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae molestias ullam commodi, blanditiis velit, placeat quos culpa ea, minima quasi fuga. Repellat eaque deleniti enim ipsum cum ex quam placeat." },
];

const Avaliacoes = ({ getQtdAvaliacoes }) => {
    //Apenas reserva e adiciona nos comentarios se tiver uma conta criada
    const { user, isAuthenticated } = useAuth();
    const [textModel, setTextModel] = useState('Tem de iniciar sessão na KUMOSI para adicionar um comentário')

    //Abri e fecha o model
    const [openModal, setOpenModal] = useState(false)
    const goToModal = () => novoComentario !== '' ? setOpenModal(!openModal) : setInvalid(true)

    const [comentarios, setComentarios] = useState(comentariosIniciais);
    const [visiveis, setVisiveis] = useState(6);
    const [novoComentario, setNovoComentario] = useState("");
    const [expandido, setExpandido] = useState({}); // Mantém o estado de quais comentários estão expandidos

    useEffect(() => {
        if (comentarios) getQtdAvaliacoes(comentarios.length)
    }, [comentarios])

    const carregarMais = () => {
        setVisiveis(prevVisiveis => prevVisiveis + 6);
    };

    const handleNovoComentarioChange = (event) => {
        setNovoComentario(event.target.value);
    };

    //Verifica se o comentario esta vazio ou nao
    const [invalid, setInvalid] = useState(false)

    const enviarComentario = (event) => {
        event.preventDefault();
        const comentarioAdicionado = {
            id: comentarios.length + 1,
            img: User,
            autor: user !== null ? `${user.name} ${user.apelido}` : '',
            data: new Date().toLocaleDateString("pt-BR"), // Ou a data fornecida pelo backend
            texto: novoComentario,
        };

        if (novoComentario !== '') {
            setComentarios([comentarioAdicionado, ...comentarios]);
            setNovoComentario("");
            setVisiveis(v => v + 1); // Garante que o novo comentário seja visível
            setInvalid(false)
        } 
        else setInvalid(true)
    };

    const toggleExpandido = (id) => {
        setExpandido(prevExpandido => ({
            ...prevExpandido,
            [id]: !prevExpandido[id]
        }));
    };

    return (
        <div className='div0-avaliacao'>

            <Modals openModal={openModal} goToModal={goToModal} textModel={textModel} />
            <div className='div-form-avalia'>
                <textarea
                    value={novoComentario}
                    onChange={handleNovoComentarioChange}
                    placeholder="O que achou do espaço...?"
                    className={invalid ? 'invalidComent' : ''}
                    required
                />
                <button type="submit" onClick={isAuthenticated ? enviarComentario : goToModal}>Comentar</button>
            </div>


            <div className='aside1-avaliacoes'>
                {comentarios.slice(0, visiveis).map(comentario => {
                    const palavras = comentario.texto.split(' ');
                    const deveEncurtar = palavras.length > 10;
                    const textoParaMostrar = deveEncurtar && !expandido[comentario.id] ? palavras.slice(0, 20).join(' ') + '[...]' : comentario.texto;

                    return (
                        <div key={comentario.id}>
                            <section>
                                <aside className='aside-image-avaliation'>
                                    <img src={comentario.img} alt="" />
                                </aside>

                                <aside className='aside-user-avaliation'>
                                    <b><span>{comentario.autor}</span></b>
                                    <p>{comentario.data}</p>
                                </aside>
                            </section>

                            <p>{textoParaMostrar}</p>
                            {deveEncurtar && (
                                <b><p onClick={() => toggleExpandido(comentario.id)} className='read-more-less'>
                                    {expandido[comentario.id] ? 'Ler menos' : 'Ler mais'}
                                </p></b>
                            )}
                        </div>
                    );
                })}
            </div>

            {visiveis < comentarios.length && (
                <button onClick={carregarMais} className='btn-carregar-mais'>Mostrar mais avaliações</button>
            )}
        </div>
    );
};

export default Avaliacoes;
