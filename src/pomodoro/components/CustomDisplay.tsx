interface Props {
    inclination: number;
    speed: number;
    calories: number;
}

export const CustomDisplay = ({inclination, speed, calories}: Props) => {
    return(
        <div className="display-container">
            <h2>Inclinación: <b>{inclination}</b></h2>
            <h2>Velocidad: <b>{speed}</b></h2>
            <h2>Calorías: <b>{calories}</b></h2>
        </div>
    );
};