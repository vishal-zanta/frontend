import * as React from "react";
import { CheckIcon, ChevronsUpDown } from "lucide-react";
import * as RPNInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const LightOnlyContext = React.createContext(false);

const PhoneInput = React.forwardRef(
  (
    { className, onChange, value, disabled, isLightOnly = false, ...props },
    ref,
  ) => {
    return (
      <LightOnlyContext.Provider value={isLightOnly}>
        <RPNInput.default
          ref={ref}
          className={cn(
            "flex",
            isLightOnly && "light-only",
            disabled && "cursor-not-allowed",
            className,
          )}
          flagComponent={FlagComponent}
          countrySelectComponent={CountrySelect}
          inputComponent={InputComponent}
          smartCaret={false}
          value={value || undefined}
          disabled={disabled}
          {...props}
          onChange={(val) => {
            if (disabled) return;
            const stripped = (val || "").replace(/\s+/g, "");
            const nationalDigits = stripped.replace(/^\+\d{1,2}/, "");

            if (nationalDigits.length <= 10) {
              onChange?.(val || "");
            }
          }}
        />
      </LightOnlyContext.Provider>
    );
  },
);
PhoneInput.displayName = "PhoneInput";

const InputComponent = React.forwardRef(
  ({ className, onChange, disabled, ...props }, ref) => {
    const handleChange = (e) => {
      if (disabled) return;
      const val = e.target.value.replace(/\D/g, "");
      const nationalDigits = val.replace(/^\+\d{1,2}/, "");
      if (nationalDigits.length <= 10) {
        onChange?.(e);
      }
    };

    return (
      <Input
        className={cn(
          "rounded-e-lg rounded-s-none h-full disabled:bg-muted/70 disabled:text-muted-foreground disabled:cursor-not-allowed",
          className,
        )}
        disabled={disabled}
        {...props}
        onChange={handleChange}
        ref={ref}
      />
    );
  },
);
InputComponent.displayName = "InputComponent";

const CountrySelect = ({
  disabled,
  value: selectedCountry,
  options: countryList,
  onChange,
}) => {
  const isLightOnly = React.useContext(LightOnlyContext);
  const scrollAreaRef = React.useRef(null);
  const [searchValue, setSearchValue] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Popover
      open={isOpen}
      modal
      onOpenChange={(open) => {
        if (disabled) return;
        setIsOpen(open);
        open && setSearchValue("");
      }}
    >
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="flex gap-1 rounded-e-none rounded-s-lg border-r-0 px-3 focus:z-10 h-full disabled:bg-muted/70 disabled:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-100"
          disabled={disabled}
        >
          <FlagComponent
            country={selectedCountry}
            countryName={selectedCountry}
          />
          <ChevronsUpDown
            className={cn(
              "-mr-2 size-4 opacity-50",
              disabled ? "hidden" : "opacity-100",
            )}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className={cn("w-[300px] p-0", isLightOnly && "light-only")}
      >
        <Command>
          <CommandInput
            value={searchValue}
            onValueChange={(value) => {
              setSearchValue(value);
              setTimeout(() => {
                if (scrollAreaRef.current) {
                  const viewportElement = scrollAreaRef.current.querySelector(
                    "[data-radix-scroll-area-viewport]",
                  );
                  if (viewportElement) {
                    viewportElement.scrollTop = 0;
                  }
                }
              }, 0);
            }}
            placeholder="Search country..."
          />
          <CommandList>
            <ScrollArea ref={scrollAreaRef} className="h-72">
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup>
                {countryList.map(({ value, label }) =>
                  value ? (
                    <CountrySelectOption
                      key={value}
                      country={value}
                      countryName={label}
                      selectedCountry={selectedCountry}
                      onChange={onChange}
                      onSelectComplete={() => setIsOpen(false)}
                    />
                  ) : null,
                )}
              </CommandGroup>
            </ScrollArea>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

const CountrySelectOption = ({
  country,
  countryName,
  selectedCountry,
  onChange,
  onSelectComplete,
}) => {
  const handleSelect = () => {
    onChange(country);
    onSelectComplete();
  };

  return (
    <CommandItem className="gap-2" onSelect={handleSelect}>
      <FlagComponent country={country} countryName={countryName} />
      <span className="flex-1 text-sm">{countryName}</span>
      <span className="text-sm text-foreground/50">{`+${RPNInput.getCountryCallingCode(country)}`}</span>
      <CheckIcon
        className={`ml-auto size-4 ${country === selectedCountry ? "opacity-100" : "opacity-0"}`}
      />
    </CommandItem>
  );
};

const FlagComponent = ({ country, countryName }) => {
  const Flag = flags[country];

  return (
    <span className="flex h-4 w-6 overflow-hidden rounded-sm bg-foreground/20 [&_svg:not([class*='size-'])]:size-full">
      {Flag && <Flag title={countryName} />}
    </span>
  );
};

export { PhoneInput };
