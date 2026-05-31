# Diseño EPN — Paleta institucional y estilos base

## Colores institucionales

| Color         | Hex     | Uso                  |
|---------------|---------|----------------------|
| Azul oscuro   | #1A2F6E | Ciencia, header, fondo |
| Rojo          | #C41E3A | Triunfo, botones     |
| Dorado        | #C9A84C | Nobleza, acentos     |

## Variables CSS

```css
:root {
  --epn-azul: #1A2F6E;
  --epn-rojo: #C41E3A;
  --epn-dorado: #C9A84C;
  --epn-azul-hover: #14255B;
  --epn-rojo-hover: #A01830;
  --epn-dorado-hover: #B8943B;
  --epn-blanco: #FFFFFF;
  --epn-gris-claro: #F5F5F5;
  --epn-gris: #CCCCCC;
  --epn-texto: #333333;
}
```

## Header

```css
.epn-header {
  background: linear-gradient(135deg, var(--epn-azul), #0F1C42);
  color: var(--epn-blanco);
  padding: 1.5rem 2rem;
  text-align: center;
  border-bottom: 4px solid var(--epn-dorado);
}
.epn-header h1 {
  margin: 0;
  font-size: 1.8rem;
  letter-spacing: 1px;
}
.epn-header .subtitle {
  color: var(--epn-dorado);
  font-size: 0.95rem;
  margin-top: 0.25rem;
}
```

## Layout en grid de 2 columnas

```css
.epn-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}
@media (max-width: 768px) {
  .epn-grid {
    grid-template-columns: 1fr;
  }
}
```

## Formulario

```css
.epn-form {
  background: var(--epn-blanco);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.epn-form label {
  display: block;
  font-weight: 600;
  color: var(--epn-azul);
  margin-bottom: 0.35rem;
}
```

## Inputs

```css
.epn-input {
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--epn-gris);
  border-radius: 4px;
  font-size: 1rem;
  color: var(--epn-texto);
  transition: border-color 0.2s;
}
.epn-input:focus {
  outline: none;
  border-color: var(--epn-azul);
  box-shadow: 0 0 0 3px rgba(26,47,110,0.15);
}
```

## Botón principal

```css
.epn-btn {
  background: var(--epn-rojo);
  color: var(--epn-blanco);
  border: none;
  padding: 0.7rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}
.epn-btn:hover {
  background: var(--epn-rojo-hover);
}
.epn-btn:disabled {
  background: var(--epn-gris);
  cursor: not-allowed;
}
```

## Mensajes de éxito y error

```css
.epn-success {
  background: #E8F5E9;
  color: #2E7D32;
  border: 1px solid #A5D6A7;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  font-weight: 500;
}
.epn-error {
  background: #FDECEA;
  color: var(--epn-rojo);
  border: 1px solid #F5C6CB;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  font-weight: 500;
}
```
