import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

const MouseEnterContext = createContext<
  [boolean, React.Dispatch<React.SetStateAction<boolean>>] | undefined
>(undefined);

export function CardContainer({
  children,
  className = '',
  containerClassName = '',
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMouseEntered, setIsMouseEntered] = useState(false);
  const [canHover, setCanHover] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = () => {
      setCanHover(mq.matches);
      if (!mq.matches) {
        setIsMouseEntered(false);
        if (containerRef.current) {
          containerRef.current.style.transform = '';
        }
      }
    };
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || !containerRef.current) return;
    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 30;
    const y = (e.clientY - top - height / 2) / 30;
    containerRef.current.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  };

  const handleMouseEnter = () => {
    if (!canHover) return;
    setIsMouseEntered(true);
  };

  const handleMouseLeave = () => {
    setIsMouseEntered(false);
    if (!containerRef.current) return;
    containerRef.current.style.transform = canHover
      ? 'rotateY(0deg) rotateX(0deg)'
      : '';
  };

  return (
    <MouseEnterContext.Provider value={[isMouseEntered, setIsMouseEntered]}>
      <div
        className={`flex items-stretch justify-center ${containerClassName}`}
        style={canHover ? { perspective: '1000px' } : undefined}
      >
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative w-full transition-transform duration-200 ease-out active:scale-[0.985] md:active:scale-100 ${className}`}
          style={canHover ? { transformStyle: 'preserve-3d' } : undefined}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  );
}

export function CardBody({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`h-full w-full md:[transform-style:preserve-3d] md:[&>*]:[transform-style:preserve-3d] ${className}`}
    >
      {children}
    </div>
  );
}

export function CardItem({
  children,
  className = '',
  translateZ = 0,
}: {
  children: ReactNode;
  className?: string;
  translateZ?: number;
}) {
  const context = useContext(MouseEnterContext);
  const isMouseEntered = context?.[0] ?? false;

  return (
    <div
      className={`transition-transform duration-200 ease-out ${className}`}
      style={{
        transform: isMouseEntered ? `translateZ(${translateZ}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
}
