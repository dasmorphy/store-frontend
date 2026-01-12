import BackButton from "./BackButton";
import { IoMdArrowRoundBack } from "react-icons/io";
interface TitleProps {
  title: string;
  description: string;
  showBackButton?: boolean;
  backRoute?: string;
  onBeforeNavigate?: () => Promise<boolean> | boolean;
}

export const PageTitle = ({
  title,
  description,
  showBackButton = true,
  backRoute,
  onBeforeNavigate,
}: TitleProps) => {
  return (
    <div className="w-full flex justify-between py-1">
      <div className="flex items-start">
        {/* Rayita naranja del lado izquierdo */}
        <div
          className="w-[7px] mr-4 flex-shrink-0 self-stretch"
          style={{ backgroundColor: "#FF6F1D" }}
        ></div>
        {/* Contenido del título y descripción */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-primary">{title}</h1>
          <p className="text-base text-[#00206A] leading-4">{description}</p>
        </div>
      </div>

      {/* Botón solo visible en pantallas grandes (lg) */}
      {showBackButton && (
        <div className="hidden md:block flex-shrink-0">
          <BackButton
            className="self-start py-2 px-3 bg-[#FF6F1D] 
                    rounded-xl text-sm text-white font-bold flex items-center gap-1
                    hover:bg-[#FBD9C7] hover:text-[#FF6F1D] transition-all duration-200"
            to={backRoute}
            onBeforeNavigate={onBeforeNavigate}
          >
            <IoMdArrowRoundBack />
            Atrás
          </BackButton>
        </div>
      )}
    </div>
  );
};
