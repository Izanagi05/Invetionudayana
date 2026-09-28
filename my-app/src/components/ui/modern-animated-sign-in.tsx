import {
  memo,
  ReactNode,
  useState,
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  forwardRef,
} from "react";
import {
  motion,
  useAnimation,
  useInView,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

// ==================== Input Component ====================

export interface ModernInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  glowColor?: string;
}

const Input = memo(
  forwardRef<HTMLInputElement, ModernInputProps>(function Input(
    { className, type, glowColor = "#4e9b7c", ...props },
    ref
  ) {
    const radius = 120;
    const [visible, setVisible] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({
      currentTarget,
      clientX,
      clientY,
    }: React.MouseEvent<HTMLDivElement>) {
      const { left, top } = currentTarget.getBoundingClientRect();
      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    }

    return (
      <motion.div
        style={{
          background: useMotionTemplate`
        radial-gradient(
          ${visible ? radius + "px" : "0px"} circle at ${mouseX}px ${mouseY}px,
          ${glowColor},
          transparent 80%
        )
      `,
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="group/input rounded-xl p-[2px] transition duration-300"
      >
        <input
          type={type}
          className={cn(
            "shadow-input flex h-10 w-full rounded-[10px] border border-[#4e9b7c]/30 bg-[#f8f6ea] px-3.5 py-2 text-sm font-semibold text-[#203028] placeholder:text-[#385244]/50 transition duration-200 group-hover/input:border-[#4e9b7c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4e9b7c] disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          ref={ref}
          {...props}
        />
      </motion.div>
    );
  })
);

Input.displayName = "Input";

// ==================== BoxReveal Component ====================

export type BoxRevealProps = {
  children: ReactNode;
  width?: string;
  boxColor?: string;
  duration?: number;
  overflow?: string;
  position?: string;
  className?: string;
};

const BoxReveal = memo(function BoxReveal({
  children,
  width = "fit-content",
  boxColor = "#4e9b7c",
  duration = 0.45,
  overflow = "hidden",
  position = "relative",
  className,
}: BoxRevealProps) {
  const mainControls = useAnimation();
  const slideControls = useAnimation();
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const [animDone, setAnimDone] = useState(false);

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
      slideControls.start("visible").then(() => {
        setAnimDone(true);
      });
    } else {
      setAnimDone(false);
      slideControls.start("hidden");
      mainControls.start("hidden");
    }
  }, [isInView, mainControls, slideControls]);

  return (
    <div
      ref={ref}
      style={{
        position: position as
          | "relative"
          | "absolute"
          | "fixed"
          | "sticky"
          | "static",
        width,
        overflow: animDone ? "visible" : overflow,
      }}
      className={className}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 25 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: duration ?? 0.45, delay: 0.1, ease: "easeOut" }}
        className="pb-1"
      >
        {children}
      </motion.div>
      {!animDone && (
        <motion.div
          variants={{ hidden: { left: 0 }, visible: { left: "100%" } }}
          initial="hidden"
          animate={slideControls}
          transition={{ duration: duration ?? 0.45, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 20,
            background: boxColor ?? "#4e9b7c",
            borderRadius: 6,
          }}
        />
      )}
    </div>
  );
});

// ==================== Ripple Component ====================

export type RippleProps = {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
  className?: string;
};

const Ripple = memo(function Ripple({
  mainCircleSize = 180,
  mainCircleOpacity = 0.35,
  numCircles = 8,
  className = "",
}: RippleProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]",
        className
      )}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 85;
        const opacity = Math.max(0.04, mainCircleOpacity - i * 0.04);
        const animationDelay = `${i * 0.08}s`;
        const borderStyle = i === numCircles - 1 ? "dashed" : "solid";

        return (
          <span
            key={i}
            className="absolute rounded-full border"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              animationDelay,
              borderStyle,
              borderWidth: "1.5px",
              borderColor: "rgba(78, 155, 124, 0.45)",
              backgroundColor: "rgba(220, 242, 235, 0.15)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        );
      })}
    </div>
  );
});

// ==================== OrbitingCircles Component ====================

export type OrbitingCirclesProps = {
  className?: string;
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  radius?: number;
  path?: boolean;
};

const OrbitingCircles = memo(function OrbitingCircles({
  className,
  children,
  reverse = false,
  duration = 20,
  delay = 10,
  radius = 50,
  path = true,
}: OrbitingCirclesProps) {
  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <circle
            className="stroke-[#4e9b7c]/25 stroke-[1.5]"
            strokeDasharray="4 4"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}
      <div
        style={
          {
            "--duration": duration,
            "--radius": radius,
            "--delay": -delay,
          } as React.CSSProperties
        }
        className={cn(
          "absolute flex size-full transform-gpu animate-orbit items-center justify-center rounded-full [animation-delay:calc(var(--delay)*1000ms)]",
          { "[animation-direction:reverse]": reverse },
          className
        )}
      >
        {children}
      </div>
    </>
  );
});

// ==================== TechOrbitDisplay Component ====================

export type IconConfig = {
  className?: string;
  duration?: number;
  delay?: number;
  radius?: number;
  path?: boolean;
  reverse?: boolean;
  component: () => React.ReactNode;
};

export type TechnologyOrbitDisplayProps = {
  iconsArray: IconConfig[];
  text?: string;
  subtext?: string;
};

const TechOrbitDisplay = memo(function TechOrbitDisplay({
  iconsArray,
  text = "KARMA BUMI",
  subtext = "Timbang Beban • Tebus Nyata",
}: TechnologyOrbitDisplayProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden">
      <div className="pointer-events-none z-10 flex flex-col items-center text-center px-4">
        <span className="inline-block text-xs font-black tracking-[0.25em] text-[#34735a] bg-[#dcf2eb] border border-[#4e9b7c]/30 rounded-full px-3.5 py-1 mb-3 shadow-[0_2px_0_#34735a]">
          GERBANG EKOLOGIS
        </span>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#203028] drop-shadow-sm">
          {text}
        </h1>
        {subtext && (
          <p className="mt-2 text-xs sm:text-sm font-semibold text-[#385244] max-w-xs">
            {subtext}
          </p>
        )}
      </div>

      {iconsArray.map((icon, index) => (
        <OrbitingCircles
          key={index}
          className={icon.className}
          duration={icon.duration}
          delay={icon.delay}
          radius={icon.radius}
          path={icon.path}
          reverse={icon.reverse}
        >
          {icon.component()}
        </OrbitingCircles>
      ))}
    </div>
  );
});

// ==================== AnimatedForm Component ====================

export type FieldType = "text" | "email" | "password";

export type Field = {
  label: string;
  name?: string;
  required?: boolean;
  type: FieldType;
  placeholder?: string;
  value?: string;
  autoComplete?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
};

export type AnimatedFormProps = {
  header: string;
  subHeader?: string;
  badge?: string;
  fields: Field[];
  submitButton: string;
  isSubmitting?: boolean;
  textVariantButton?: string;
  errorField?: string;
  fieldPerRow?: number;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  googleLogin?: string;
  goTo?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  extraContent?: ReactNode;
};

type Errors = {
  [key: string]: string;
};

const AnimatedForm = memo(function AnimatedForm({
  header,
  subHeader,
  badge = "✦ PORTAL PENGAKUAN",
  fields,
  submitButton,
  isSubmitting = false,
  textVariantButton,
  errorField,
  fieldPerRow = 1,
  onSubmit,
  googleLogin,
  goTo,
  extraContent,
}: AnimatedFormProps) {
  const [visibleMap, setVisibleMap] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Errors>({});

  const toggleVisibility = (key: string) => {
    setVisibleMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const validateForm = (event: FormEvent<HTMLFormElement>) => {
    const currentErrors: Errors = {};
    fields.forEach((field) => {
      const fieldId = field.name ?? field.label;
      const element = (event.target as HTMLFormElement)[fieldId] as
        | HTMLInputElement
        | undefined;
      const value = element ? element.value : field.value ?? "";

      if (field.required && !value.trim()) {
        currentErrors[fieldId] = `${field.label} wajib diisi.`;
      } else if (
        field.type === "email" &&
        value &&
        !/\S+@\S+\.\S+/.test(value)
      ) {
        currentErrors[fieldId] = "Format email tidak valid.";
      } else if (field.type === "password" && value && value.length < 6) {
        currentErrors[fieldId] = "Password minimal 6 karakter.";
      }
    });
    return currentErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formErrors = validateForm(event);

    if (Object.keys(formErrors).length === 0) {
      setErrors({});
      onSubmit(event);
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-3.5">
      {/* ── Cohesive Header Block ── */}
      <div className="flex flex-col gap-1.5">
        {badge && (
          <BoxReveal boxColor="#4e9b7c" duration={0.35}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4e9b7c]/40 bg-[#dcf2eb] px-3 py-1 text-[11px] font-black tracking-wider text-[#34735a] shadow-[0_2px_0_#34735a]">
              {badge}
            </span>
          </BoxReveal>
        )}

        <BoxReveal boxColor="#4e9b7c" duration={0.35}>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#203028] leading-normal pb-1.5">
            {header}
          </h2>
        </BoxReveal>

        {subHeader && (
          <BoxReveal boxColor="#4e9b7c" duration={0.35}>
            <p className="text-xs sm:text-sm font-semibold text-[#385244] leading-relaxed max-w-sm">
              {subHeader}
            </p>
          </BoxReveal>
        )}
      </div>

      {googleLogin && (
        <>
          <BoxReveal
            boxColor="#4e9b7c"
            duration={0.35}
            overflow="visible"
            width="100%"
          >
            <button
              className="g-button group/btn relative flex h-11 w-full items-center justify-center gap-3 rounded-xl border-2 border-[#4e9b7c]/30 bg-[#f8f6ea] px-4 font-bold text-xs tracking-wider text-[#203028] shadow-[0_3px_0_#34735a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4e9b7c] hover:bg-[#dcf2eb] active:translate-y-0.5"
              type="button"
              onClick={() => {
                alert("Fitur Google Auth akan segera tersedia!");
              }}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{googleLogin}</span>
              <BottomGradient />
            </button>
          </BoxReveal>

          <BoxReveal boxColor="#4e9b7c" duration={0.35} width="100%">
            <div className="flex items-center gap-3 py-1">
              <hr className="flex-1 border-dashed border-[#4e9b7c]/30" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#385244]/70">
                atau isi manual
              </p>
              <hr className="flex-1 border-dashed border-[#4e9b7c]/30" />
            </div>
          </BoxReveal>
        </>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div
          className={cn(
            "grid gap-2.5 mb-2.5",
            fieldPerRow === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
          )}
        >
          {fields.map((field) => {
            const fieldId = field.name ?? field.label;
            const hasError = Boolean(field.error || errors[fieldId]);
            const isPassword = field.type === "password";
            const isVisible = Boolean(visibleMap[fieldId]);

            return (
              <div key={fieldId} className="flex flex-col gap-1.5">
                <BoxReveal boxColor="#4e9b7c" duration={0.35}>
                  <Label htmlFor={fieldId}>
                    {field.label}{" "}
                    {field.required && (
                      <span className="text-red-500 font-bold">*</span>
                    )}
                  </Label>
                </BoxReveal>

                <BoxReveal
                  width="100%"
                  boxColor="#4e9b7c"
                  duration={0.35}
                  className="flex flex-col w-full"
                >
                  <div className="relative">
                    <Input
                      type={
                        isPassword
                          ? isVisible
                            ? "text"
                            : "password"
                          : field.type
                      }
                      id={fieldId}
                      name={fieldId}
                      value={field.value}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      onChange={field.onChange}
                      aria-invalid={hasError}
                      className={cn(
                        hasError &&
                          "border-red-500 focus-visible:ring-red-400 bg-red-50/40"
                      )}
                    />

                    {isPassword && (
                      <button
                        type="button"
                        onClick={() => toggleVisibility(fieldId)}
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#385244] hover:text-[#203028] transition-colors"
                        aria-label={
                          isVisible
                            ? "Sembunyikan password"
                            : "Tampilkan password"
                        }
                      >
                        {isVisible ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>

                  {hasError && (
                    <p
                      className="text-[11px] font-bold text-red-600 pt-0.5"
                      role="alert"
                    >
                      {field.error || errors[fieldId]}
                    </p>
                  )}
                </BoxReveal>
              </div>
            );
          })}
        </div>

        {extraContent}

        {errorField && (
          <BoxReveal width="100%" boxColor="#4e9b7c" duration={0.35}>
            <div
              className="p-3 mb-3 rounded-xl border border-red-300 bg-red-50 text-xs font-bold text-red-700"
              role="alert"
            >
              {errorField}
            </div>
          </BoxReveal>
        )}

        <BoxReveal
          width="100%"
          boxColor="#4e9b7c"
          duration={0.35}
          overflow="visible"
        >
          <button
            className="relative group/btn w-full h-11 rounded-xl bg-[#4e9b7c] font-black text-sm tracking-wider text-[#f8f6ea] shadow-[0_4px_0_#34735a] transition-all duration-200 hover:bg-[#34735a] hover:scale-[1.01] active:translate-y-0.5 active:shadow-[0_2px_0_#34735a] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 overflow-hidden"
            type="submit"
            disabled={isSubmitting}
          >
            <span>{submitButton}</span>
            <span>&rarr;</span>
            <BottomGradient />
          </button>
        </BoxReveal>

        {textVariantButton && goTo && (
          <BoxReveal boxColor="#4e9b7c" duration={0.35} width="100%">
            <div className="mt-4 text-center">
              <button
                type="button"
                className="text-xs font-bold text-[#385244] hover:text-[#4e9b7c] underline underline-offset-4 transition-colors"
                onClick={goTo}
              >
                {textVariantButton}
              </button>
            </div>
          </BoxReveal>
        )}
      </form>
    </div>
  );
});

const BottomGradient = () => {
  return (
    <>
      <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-0.5 w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-[#82c3aa] to-transparent pointer-events-none" />
      <span className="group-hover/btn:opacity-100 blur-[2px] block transition duration-500 opacity-0 absolute h-0.5 w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-[#f5a623] to-transparent pointer-events-none" />
    </>
  );
};

// ==================== AuthTabs Component ====================

export interface AuthTabsProps {
  formProps: AnimatedFormProps;
}

const AuthTabs = memo(function AuthTabs({ formProps }: AuthTabsProps) {
  return (
    <div className="flex justify-center w-full">
      <AnimatedForm {...formProps} />
    </div>
  );
});

// ==================== Label Component ====================

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {
  htmlFor?: string;
}

const Label = memo(function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn(
        "text-xs font-black uppercase tracking-wider text-[#203028]",
        className
      )}
      {...props}
    />
  );
});

// ==================== Exports ====================

export {
  Input,
  BoxReveal,
  Ripple,
  OrbitingCircles,
  TechOrbitDisplay,
  AnimatedForm,
  AuthTabs,
  Label,
  BottomGradient,
};
