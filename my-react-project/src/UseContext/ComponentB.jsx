import ComponantC from "./ComponentC";

export default function ComponantB() {
    return (
        <>
            <div className="w-[180px] h-[180px] border-4 text-center border-amber-50">
                <h1>Componant B</h1>
                <ComponantC/>
            </div>
        </>
    );
}