import React, { useState } from 'react';
// Importamos el CSS. Asegúrate de que el archivo se llame exactamente Delivery.css
import './Delivery.css';

export const Delivery = () => {
    const [direccion, setDireccion] = useState('');

    const confirmarPedido = () => {
        if (direccion.trim() === '') {
            alert("Por favor, ingresa una dirección para el envío.");
        } else {
            alert(`¡Excelente! Tu pedido será enviado a: ${direccion}`);
        }
    };

    return (
        <div className="delivery-container">
            <div className="delivery-card">
                <div className="delivery-header">
                    <span className="delivery-icon">🚚</span>
                    <h2>Módulo de Delivery</h2>
                </div>

                <p className="delivery-welcome">
                    Hola <strong> BIENVENIDO </strong>, gestiona tus entregas aquí.
                </p>

                <div className="delivery-input-group">
                    <label>Dirección de destino:</label>
                    <input
                        type="text"
                        placeholder="Ej: Av. Javier Prado 123"
                        value={direccion}
                        onChange={(e) => setDireccion(e.target.value)}
                    />
                </div>

                <button className="delivery-btn" onClick={confirmarPedido}>
                    Confirmar Pedido
                </button>
            </div>
        </div>
    );
};