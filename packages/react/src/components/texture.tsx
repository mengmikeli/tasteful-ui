"use client"

import * as React from "react"

import { cn } from "../lib/cn"
import {
  resolveTexture,
  textureDataAttrs,
  type TextureIntensity,
  type TextureName,
  type TextureOwnProps,
} from "../lib/texture"

type TextureContextValue = {
  texture: TextureName
  textureIntensity: TextureIntensity
  textureDensity?: number
}

const TextureContext = React.createContext<TextureContextValue | null>(null)

export type TextureProviderProps = {
  texture?: TextureName
  textureIntensity?: TextureIntensity
  textureDensity?: number
  children?: React.ReactNode
}

function TextureProvider({
  texture = "none",
  textureIntensity = "subtle",
  textureDensity,
  children,
}: TextureProviderProps) {
  const value = React.useMemo(
    () => ({ texture, textureIntensity, textureDensity }),
    [texture, textureIntensity, textureDensity]
  )
  return (
    <TextureContext.Provider value={value}>{children}</TextureContext.Provider>
  )
}

function useResolvedTexture(
  texture?: TextureName,
  textureIntensity?: TextureIntensity,
  textureDensity?: number
) {
  const ctx = React.useContext(TextureContext)
  return resolveTexture(
    texture,
    textureIntensity,
    textureDensity,
    ctx?.texture ?? "none",
    ctx?.textureIntensity ?? "subtle",
    ctx?.textureDensity
  )
}

function TextureLayer({ active }: { active: boolean }) {
  if (!active) return null
  return <span className="tasteful-texture-layer" aria-hidden="true" />
}

export type TextureProps = React.HTMLAttributes<HTMLDivElement> & TextureOwnProps

const Texture = React.forwardRef<HTMLDivElement, TextureProps>(function Texture(
  { texture, textureIntensity, textureDensity, className, children, ...props },
  ref
) {
  const resolved = useResolvedTexture(texture, textureIntensity, textureDensity)
  return (
    <div
      ref={ref}
      className={cn("tasteful-texture", className)}
      {...textureDataAttrs(resolved)}
      {...props}
    >
      <TextureLayer active={resolved.active} />
      {children}
    </div>
  )
})

export {
  Texture,
  TextureProvider,
  TextureLayer,
  TextureContext,
  useResolvedTexture,
}
export type { TextureIntensity, TextureName, TextureOwnProps }
