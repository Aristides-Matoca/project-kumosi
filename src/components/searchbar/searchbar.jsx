import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'reactstrap';
import './searchbar.css'

function SearchBar() {
    const [country, setCountry] = useState('')
    const [city, setCity] = useState('')
    const [category, setCategory] = useState('')
    const [countryError, setCountryError] = useState(false)
    const [cityError, setCityError] = useState(false)
    const [categoryError, setCategoryError] = useState(false)

    const validateCountry = () => {
        if (country === '') setCountryError(true)
    }

    const validateCity = () => {
        if (city === '') setCityError(true)
    }

    const validateCategory = () => {
        if (category === '') setCategoryError(true)
    }

    const navigate = useNavigate()

    const handleSearch = () => {
        validateCountry()
        validateCity()
        validateCategory()

        if (country !== '' && city !== '' && category !== '')
            navigate('/searching-spaces', { state: { country: country, city: city, category: category }})
    };

    return (
        <>
            <div className='div-search'>
                {
                    /*<div className='div1-input'>
                        <input type="text" placeholder='O que está procurando?' className='divs-input' />
                    </div>

                    <div className='div2-input'>
                        <input type="text" placeholder='Localização' className='divs-input' />
                    </div>*/
                }

                <div className='div3-input'>
                    <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={countryError ? 'select-error' : ''}
                    >
                        <option value="" hidden>País</option>
                        <option value="Angola">Angola</option>
                    </select>
                </div>

                <div className='div3-input'>
                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className={cityError ? 'select-error' : ''}
                    >
                        <option value="" hidden>Cidade</option>
                        <option value="Luanda">Luanda</option>
                    </select>
                </div>

                <div className='div3-input'>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className={categoryError ? 'select-error' : ''}
                    >
                        <option value="" hidden>Categoria</option>
                        <option value="1">Salas de reuniões</option>
                        <option value="2">Mesas exclusivas</option>
                        <option value="3">Escritórios</option>
                        <option value="4">Auditórios</option>
                    </select>
                </div>

                <Button className='search-button' onClick={() => handleSearch()}>Pesquisar</Button>
            </div>
        </>
    );
}

export default SearchBar;
