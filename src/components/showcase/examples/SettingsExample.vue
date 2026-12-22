<script setup lang="ts">
import { toast } from 'vue-sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'

const notifications = [
  { id: 'mail', title: 'Correo', text: 'Resumen semanal de actividad.', on: true },
  { id: 'push', title: 'Notificaciones push', text: 'Avisos al momento en el navegador.', on: false },
]
</script>

<template>
  <div class="space-y-4">
    <Card data-section="Perfil">
      <CardHeader>
        <CardTitle>Perfil</CardTitle>
        <CardDescription>Así te verá el resto del equipo.</CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2">
            <Label for="first-name">Nombre</Label>
            <Input id="first-name" model-value="Alex" />
          </div>
          <div class="space-y-2">
            <Label for="username">Usuario</Label>
            <Input id="username" model-value="alex" />
          </div>
        </div>
        <div class="space-y-2">
          <Label for="bio">Biografía</Label>
          <Textarea id="bio" placeholder="Cuéntanos algo sobre ti" />
        </div>
      </CardContent>
      <CardFooter class="justify-end gap-3">
        <Button variant="ghost">Descartar</Button>
        <Button @click="toast('Perfil guardado')">Guardar cambios</Button>
      </CardFooter>
    </Card>

    <Card data-section="Notificaciones">
      <CardHeader><CardTitle>Notificaciones</CardTitle></CardHeader>
      <CardContent class="space-y-4">
        <template v-for="(item, index) in notifications" :key="item.id">
          <Separator v-if="index" />
          <div class="flex items-center justify-between gap-4">
            <div>
              <Label :for="item.id">{{ item.title }}</Label>
              <p class="text-muted-foreground text-sm">{{ item.text }}</p>
            </div>
            <Switch :id="item.id" :default-value="item.on" />
          </div>
        </template>
      </CardContent>
    </Card>

    <Alert variant="warning-subtle">
      <AlertTitle>Correo sin verificar</AlertTitle>
      <AlertDescription>Verifícalo para recibir las facturas.</AlertDescription>
    </Alert>

    <Card data-section="Zona de peligro">
      <CardHeader>
        <CardTitle>Zona de peligro</CardTitle>
        <CardDescription>Eliminar la cuenta no se puede deshacer.</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button variant="danger">Eliminar cuenta</Button>
      </CardFooter>
    </Card>
  </div>
</template>
