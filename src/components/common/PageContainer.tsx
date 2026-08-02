import { Container, type ContainerProps } from "@mui/material";
export function PageContainer(props: ContainerProps) {
  return (
    <Container
      maxWidth="xl"
      sx={{ py: { xs: 2.5, md: 3.5 }, ...props.sx }}
      {...props}
    />
  );
}
