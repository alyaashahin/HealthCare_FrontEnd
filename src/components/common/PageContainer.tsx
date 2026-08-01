import { Container, type ContainerProps } from "@mui/material";
export function PageContainer(props: ContainerProps) {
  return (
    <Container
      maxWidth="xl"
      sx={{ py: { xs: 4, md: 7 }, ...props.sx }}
      {...props}
    />
  );
}
