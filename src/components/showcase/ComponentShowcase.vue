<script setup lang="ts">
import { ArrowRight, Plus, Trash2 } from '@lucide/vue'
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import ChartsDemo from './ChartsDemo.vue'
import InvoiceTable from './InvoiceTable.vue'
import ShowcaseSection from './ShowcaseSection.vue'
import SidebarDemo from './SidebarDemo.vue'

const buttonVariants = ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const
const badgeVariants = ['default', 'secondary', 'outline', 'destructive'] as const
const volume = ref([60])
</script>

<template>
  <div class="space-y-10">
    <ShowcaseSection title="Botones">
      <div class="flex flex-wrap items-center gap-3">
        <Button v-for="variant in buttonVariants" :key="variant" :variant="variant">{{ variant }}</Button>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <Button size="sm">Pequeño</Button>
        <Button>Normal</Button>
        <Button size="lg">Grande</Button>
        <Button><Plus /> Con icono</Button>
        <Button variant="outline">Continuar <ArrowRight /></Button>
        <Button variant="outline" size="icon" aria-label="Eliminar"><Trash2 /></Button>
        <Button disabled>Deshabilitado</Button>
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Badges">
      <div class="flex flex-wrap gap-3">
        <Badge v-for="variant in badgeVariants" :key="variant" :variant="variant">{{ variant }}</Badge>
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Formulario">
      <Card>
        <CardHeader>
          <CardTitle>Nuevo proyecto</CardTitle>
          <CardDescription>Controles habituales dentro de una card.</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="space-y-2">
            <Label for="name">Nombre</Label>
            <Input id="name" placeholder="Mi sistema de diseño" />
          </div>
          <div class="space-y-2">
            <Label for="email">Correo</Label>
            <Input id="email" model-value="correo-no-valido" aria-invalid="true" aria-describedby="email-error" />
            <p id="email-error" class="text-destructive text-sm">Escribe un correo válido.</p>
          </div>
          <div class="space-y-2">
            <Label for="visibility">Visibilidad</Label>
            <Select default-value="private">
              <SelectTrigger id="visibility" class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="private">Privado</SelectItem>
                <SelectItem value="public">Público</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div class="space-y-2">
            <Label for="description">Descripción</Label>
            <Textarea id="description" placeholder="¿Para qué es este proyecto?" />
          </div>
          <RadioGroup default-value="web" aria-label="Plataforma" class="flex gap-4">
            <div v-for="platform in ['web', 'móvil']" :key="platform" class="flex items-center gap-2">
              <RadioGroupItem :id="platform" :value="platform" />
              <Label :for="platform">{{ platform }}</Label>
            </div>
          </RadioGroup>
          <div class="flex items-center gap-2">
            <Checkbox id="terms" :default-value="true" />
            <Label for="terms">Incluir tema oscuro</Label>
          </div>
          <div class="flex items-center gap-2">
            <Switch id="notify" :default-value="true" />
            <Label for="notify">Avisos de contraste</Label>
          </div>
          <div class="space-y-2">
            <Label>Volumen: {{ volume[0] }}</Label>
            <Slider v-model="volume" :max="100" :step="1" />
          </div>
        </CardContent>
        <CardFooter class="gap-3">
          <Button @click="toast('Proyecto creado')">Crear</Button>
          <Button variant="outline">Cancelar</Button>
        </CardFooter>
      </Card>
    </ShowcaseSection>

    <ShowcaseSection title="Cards">
      <div class="grid gap-4 sm:grid-cols-3">
        <Card v-for="[label, value, delta] in [['Ingresos', '24.300 €', '+12 %'], ['Usuarios', '1.842', '+4 %'], ['Bajas', '27', '-2 %']]" :key="label">
          <CardHeader>
            <CardDescription>{{ label }}</CardDescription>
            <CardTitle class="text-2xl">{{ value }}</CardTitle>
          </CardHeader>
          <CardContent class="text-muted-foreground text-xs">{{ delta }} respecto al mes anterior</CardContent>
        </Card>
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Alerts">
      <Alert>
        <AlertTitle>Información</AlertTitle>
        <AlertDescription>Alert neutro, sobre el color de card.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>No se ha podido guardar la paleta.</AlertDescription>
      </Alert>
    </ShowcaseSection>

    <ShowcaseSection title="Tabs">
      <Tabs default-value="account">
        <TabsList>
          <TabsTrigger value="account">Cuenta</TabsTrigger>
          <TabsTrigger value="billing">Facturación</TabsTrigger>
        </TabsList>
        <TabsContent value="account" class="text-muted-foreground text-sm">Datos de tu cuenta.</TabsContent>
        <TabsContent value="billing" class="text-muted-foreground text-sm">Métodos de pago y facturas.</TabsContent>
      </Tabs>
    </ShowcaseSection>

    <ShowcaseSection title="Tabla">
      <InvoiceTable />
    </ShowcaseSection>

    <ShowcaseSection title="Superposiciones">
      <div class="flex flex-wrap gap-3">
        <Dialog>
          <DialogTrigger as-child><Button variant="outline">Abrir diálogo</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>¿Eliminar el proyecto?</DialogTitle>
              <DialogDescription>Sirve para revisar fondo, texto, bordes y acciones.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">Cancelar</Button>
              <Button variant="danger">Eliminar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <DropdownMenu>
          <DropdownMenuTrigger as-child><Button variant="outline">Menú</Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Ajustes</DropdownMenuItem>
            <DropdownMenuItem variant="destructive">Cerrar sesión</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Popover>
          <PopoverTrigger as-child><Button variant="outline">Popover</Button></PopoverTrigger>
          <PopoverContent>
            <p class="font-medium">Dimensiones</p>
            <p class="text-muted-foreground text-sm">Texto secundario dentro de un popover.</p>
          </PopoverContent>
        </Popover>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger as-child><Button variant="outline">Tooltip</Button></TooltipTrigger>
            <TooltipContent>Texto de ayuda</TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <Button variant="outline" @click="toast('Cambios guardados', { description: 'Hace un momento' })">Toast</Button>
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Avatar, progreso y carga">
      <div class="flex items-center gap-3">
        <Avatar><AvatarFallback>AB</AvatarFallback></Avatar>
        <Avatar><AvatarFallback class="bg-primary text-primary-foreground">CD</AvatarFallback></Avatar>
        <Progress :model-value="66" class="flex-1" aria-label="Progreso" />
      </div>
      <Separator />
      <div class="space-y-2" aria-hidden="true">
        <Skeleton class="h-4 w-2/3" />
        <Skeleton class="h-4 w-1/2" />
      </div>
    </ShowcaseSection>

    <ShowcaseSection title="Sidebar">
      <SidebarDemo />
    </ShowcaseSection>

    <ShowcaseSection title="Gráficas" hint="Dibujadas con CSS usando --chart-1 a --chart-5.">
      <ChartsDemo />
    </ShowcaseSection>
  </div>
</template>
