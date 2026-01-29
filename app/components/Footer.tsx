import MaxWidthWrapper from "./MaxWidthWrapper";

const Footer = () => {
  return (
    <div className="flex w-full justify-center bg-muted text-foreground py-10">
      <MaxWidthWrapper>
        <div>@Copyright Learn School 2025</div>
      </MaxWidthWrapper>
    </div>
  );
};

export default Footer;
