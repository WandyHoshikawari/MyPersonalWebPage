import { useState, useEffect} from 'react'

function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);
    }, []);

    return (
        isLoading ? (
            <div className="loading-screen">
                <h1>Loading...</h1>
            </div>
        ) : (
            <div className="loading-screen" opacity={0}></div>
        )            
    )
}

export default LoadingScreen