<script setup lang="ts">
import { LogOut, Settings, Trash2, User } from '@lucide/vue'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import ShowcaseSection from '../ShowcaseSection.vue'
import ShowcaseVariant from '../ShowcaseVariant.vue'

const sides = ['top', 'right', 'bottom', 'left'] as const
</script>

<template>
  <ShowcaseSection title="Dialog y alert dialog" group="Superposiciones">
    <div class="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger as-child><Button variant="outline">Diálogo con formulario</Button></DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar perfil</DialogTitle>
            <DialogDescription>Los cambios se guardan al confirmar.</DialogDescription>
          </DialogHeader>
          <div class="space-y-2">
            <Label for="dialog-name">Nombre</Label>
            <Input id="dialog-name" model-value="Ada Lovelace" />
          </div>
          <DialogFooter>
            <DialogClose as-child><Button variant="outline">Cancelar</Button></DialogClose>
            <DialogClose as-child><Button>Guardar</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <AlertDialog>
        <AlertDialogTrigger as-child><Button variant="outline">Alert dialog</Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Publicar los cambios?</AlertDialogTitle>
            <AlertDialogDescription>Todo el equipo verá la nueva paleta.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction>Publicar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog>
        <AlertDialogTrigger as-child><Button variant="destructive">Destructivo, pequeño</Button></AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia class="bg-destructive/10 text-destructive"><Trash2 /></AlertDialogMedia>
            <AlertDialogTitle>¿Eliminar el proyecto?</AlertDialogTitle>
            <AlertDialogDescription>No se puede deshacer.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction variant="danger">Eliminar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
    <!-- Las vistas fijas enseñan lo que solo aparece al interactuar. -->
    <ShowcaseVariant label="Vista fija">
      <div class="grid items-start gap-4 sm:grid-cols-2">
        <div class="bg-popover text-popover-foreground ring-foreground/10 space-y-3 rounded-xl p-4 shadow-lg ring-1">
          <p class="font-heading text-lg font-semibold">Editar perfil</p>
          <p class="text-muted-foreground text-sm">Los cambios se guardan al confirmar.</p>
          <Input model-value="Ada Lovelace" aria-label="Nombre (vista fija)" />
          <div class="flex justify-end gap-2">
            <Button size="sm" variant="outline">Cancelar</Button>
            <Button size="sm">Guardar</Button>
          </div>
        </div>
        <div class="bg-popover text-popover-foreground ring-foreground/10 space-y-3 rounded-xl p-4 shadow-lg ring-1">
          <span class="bg-destructive/10 text-destructive flex size-10 items-center justify-center rounded-md"><Trash2 class="size-5" /></span>
          <p class="font-heading text-lg font-semibold">¿Eliminar el proyecto?</p>
          <p class="text-muted-foreground text-sm">No se puede deshacer.</p>
          <div class="flex justify-end gap-2">
            <Button size="sm" variant="outline">Cancelar</Button>
            <Button size="sm" variant="danger">Eliminar</Button>
          </div>
        </div>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Tooltip" group="Superposiciones">
    <TooltipProvider>
      <div class="flex flex-wrap gap-3">
        <Tooltip v-for="side in sides" :key="side">
          <TooltipTrigger as-child><Button variant="outline">{{ side }}</Button></TooltipTrigger>
          <TooltipContent :side="side">Texto de ayuda</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
    <ShowcaseVariant label="Vista fija">
      <div class="bg-foreground text-background w-fit rounded-md px-3 py-1.5 text-xs">Texto de ayuda</div>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Dropdown menu" group="Superposiciones">
    <DropdownMenu>
      <DropdownMenuTrigger as-child><Button variant="outline" class="w-fit">Abrir menú</Button></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem><User /> Perfil</DropdownMenuItem>
        <DropdownMenuItem><Settings /> Ajustes</DropdownMenuItem>
        <DropdownMenuItem variant="destructive"><LogOut /> Cerrar sesión</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <ShowcaseVariant label="Vista fija">
      <div class="bg-popover text-popover-foreground ring-foreground/10 w-48 rounded-md p-1 text-sm shadow-md ring-1">
        <p class="px-2 py-1.5 font-medium">Mi cuenta</p>
        <div class="bg-border -mx-1 my-1 h-px" />
        <p class="bg-accent text-accent-foreground flex items-center gap-2 rounded-sm px-2 py-1.5"><User class="size-4" /> Perfil</p>
        <p class="flex items-center gap-2 px-2 py-1.5"><Settings class="size-4" /> Ajustes</p>
        <p class="text-destructive flex items-center gap-2 px-2 py-1.5"><LogOut class="size-4" /> Cerrar sesión</p>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>

  <ShowcaseSection title="Popover" group="Superposiciones">
    <Popover>
      <PopoverTrigger as-child><Button variant="outline" class="w-fit">Abrir popover</Button></PopoverTrigger>
      <PopoverContent>
        <p class="font-medium">Dimensiones</p>
        <p class="text-muted-foreground text-sm">Texto secundario dentro de un popover.</p>
      </PopoverContent>
    </Popover>
    <ShowcaseVariant label="Vista fija">
      <div class="bg-popover text-popover-foreground ring-foreground/10 w-72 rounded-md p-4 text-sm shadow-md ring-1">
        <p class="font-medium">Dimensiones</p>
        <p class="text-muted-foreground">Texto secundario dentro de un popover.</p>
      </div>
    </ShowcaseVariant>
  </ShowcaseSection>
</template>
