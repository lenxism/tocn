"use client"

/* eslint-disable @next/next/no-img-element */

export function PokemonImage({
  name,
  number,
}: {
  name: string
  number: number
}) {
  return (
    <img
      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${number}.png`}
      alt={name}
    />
  )
}
