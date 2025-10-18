export default function BenefitsButton({icon: Icon, text}) {
    return (
        <button className="p-4 bg-green-150 flex-col rounded">
        {Icon && <Icon/>}
        <p>{text}</p>
        </button>
    );
}