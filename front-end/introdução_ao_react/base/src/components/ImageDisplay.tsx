type imageDisplayProps = {
    imageState: boolean;
}

function ImageDisplay({ imageState }: imageDisplayProps) {
    return (
        <div>
            {imageState && <img src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.treehugger.com%2Fthmb%2F1cVkYsAm_HaZpy7F5_GasOSheMc%3D%2F1500x0%2Ffilters%3Ano_upscale()%3Amax_bytes(150000)%3Astrip_icc()%2FGettyImages-946028290-0a3e92ad30be42fc90c74d223f15267b.jpg&f=1&nofb=1&ipt=752c719eec0e66431cb6bc202624b0254707200255baaddffe00b4fe70c749ef" alt="imagem" />}
        </div>
    );
}

export default ImageDisplay;